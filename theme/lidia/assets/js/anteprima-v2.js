/**
 * Anteprima nuova Lidia a schermate — /lp/anteprima-studi/ (09/12/2026) e /lp/anteprima-clienti/ (10/12/2026).
 *
 * La pagina è una sequenza di schermate intere (.ap2-s): se ne vede una alla volta e si passa
 * alla successiva con il bottone, la rotella, le frecce, lo swipe o i pallini a destra.
 * Se una schermata è più alta dello schermo (mobile), prima scorre e poi passa alla successiva.
 * Senza JS la pagina resta una pagina normale che scorre (classe ap2-pronto assente).
 *
 * Animazione: la barra della chat scrive e accende la skill (Agentica).
 * Con «riduci movimento» i passaggi sono istantanei.
 *
 * «Richiamatemi» (fino al 14/12/2026): POST /wp-json/lidia/v1/richiamami con ?c=<id Delera>. Dal 15/12 non è più in pagina: senza [data-lidia-richiamami] il codice non fa nulla.
 */
( function () {
	'use strict';

	var radice = document.querySelector( '.lidia-ap2' );
	if ( ! radice ) {
		return;
	}

	var S = Array.prototype.slice.call( radice.querySelectorAll( '.ap2-s' ) );
	var fermo = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	var DURATA = fermo ? 50 : 1150;
	var cur = -1;
	var blocco = false;

	radice.classList.add( 'ap2-pronto' );

	/* ---------- Pallini ---------- */

	var punti = radice.querySelector( '.ap2-punti' );
	// Il nome di ogni pallino: data-nome della schermata, altrimenti il suo titolo.
	S.forEach( function ( s, i ) {
		var titolo = s.querySelector( 'h1, h2' );
		var nome = s.getAttribute( 'data-nome' ) || ( titolo ? titolo.textContent.trim() : String( i + 1 ) );
		var b = document.createElement( 'button' );
		b.type = 'button';
		b.setAttribute( 'data-vai', i );
		b.setAttribute( 'aria-label', nome );
		var em = document.createElement( 'em' );
		em.textContent = nome;
		b.appendChild( em );
		b.appendChild( document.createElement( 'i' ) );
		punti.appendChild( b );
	} );
	var pallini = Array.prototype.slice.call( punti.children );

	/* ---------- Indice fisso delle tre novità ---------- */

	// Le schermate dei capitoli hanno data-cap (0, 1, 2: il layer acceso), data-cap-nome e data-cap-sotto.
	var mini = Array.prototype.slice.call( radice.querySelectorAll( '.ap2-mini button' ) );
	var miniNome = radice.querySelector( '.ap2-mini .ap2-nome' );

	function capitolo( s ) {
		if ( ! s.hasAttribute( 'data-cap' ) || ! miniNome ) {
			radice.removeAttribute( 'data-cap' );
			return;
		}
		var k = Number( s.getAttribute( 'data-cap' ) );
		radice.setAttribute( 'data-cap', k );
		mini.forEach( function ( b ) {
			b.classList.toggle( 'acceso', Number( b.getAttribute( 'data-k' ) ) === k );
		} );
		miniNome.textContent = s.getAttribute( 'data-cap-nome' ) || '';
		var sotto = document.createElement( 'small' );
		sotto.textContent = s.getAttribute( 'data-cap-sotto' ) || '';
		miniNome.appendChild( sotto );
	}

	/* ---------- Passaggio tra le schermate ---------- */

	function vai( n, daHash ) {
		if ( n < 0 || n >= S.length || n === cur || blocco ) {
			return;
		}
		var indietro = n < cur;
		var prima = S[ cur ];
		var dopo = S[ n ];
		blocco = true;

		S.forEach( function ( s ) {
			s.classList.remove( 'out', 'back' );
		} );

		// La nuova schermata entra dall'alto se si torna indietro, senza transizione sul cambio di lato.
		dopo.style.transition = 'none';
		dopo.classList.toggle( 'from-top', indietro );
		dopo.scrollTop = 0;
		void dopo.offsetWidth;
		dopo.style.transition = '';

		if ( prima ) {
			prima.classList.remove( 'on', 'from-top' );
			prima.classList.add( 'out' );
			if ( indietro ) {
				prima.classList.add( 'back' );
			}
		}

		void dopo.offsetWidth;
		dopo.classList.add( 'on' );
		cur = n;

		radice.classList.toggle( 'cover', n === 0 );
		radice.classList.toggle( 'fine', n === S.length - 1 );
		radice.classList.toggle( 'chiaro-on', dopo.classList.contains( 'ap2-chiaro' ) );
		pallini.forEach( function ( p, i ) {
			if ( i === n ) {
				p.setAttribute( 'aria-current', 'true' );
			} else {
				p.removeAttribute( 'aria-current' );
			}
		} );

		if ( ! daHash && window.history && window.history.replaceState ) {
			window.history.replaceState( null, '', window.location.pathname + window.location.search + '#' + dopo.id );
		}

		avvia( dopo.id );
		capitolo( dopo );

		setTimeout( function () {
			blocco = false;
			if ( prima ) {
				prima.classList.remove( 'out', 'back' );
			}
		}, DURATA );
	}

	radice.addEventListener( 'click', function ( e ) {
		var avanti = e.target.closest( '[data-avanti]' );
		var salto = e.target.closest( '[data-vai]' );
		if ( avanti ) {
			vai( cur + 1 );
		} else if ( salto ) {
			vai( Number( salto.getAttribute( 'data-vai' ) ) );
		}
	} );

	// Vero se la schermata non scorre, o se è già al bordo nella direzione del gesto.
	// Una schermata con overflow nascosto (la copertina) non scorre anche se il contenuto è più alto.
	function alBordo( s, verso ) {
		var oy = window.getComputedStyle( s ).overflowY;
		if ( 'hidden' === oy || 'visible' === oy || s.scrollHeight - s.clientHeight < 4 ) {
			return true;
		}
		return verso > 0 ? s.scrollTop + s.clientHeight >= s.scrollHeight - 2 : s.scrollTop <= 0;
	}

	var accumulo = 0;
	var ultimo = 0;

	window.addEventListener( 'wheel', function ( e ) {
		var verso = e.deltaY > 0 ? 1 : -1;
		if ( ! alBordo( S[ cur ], verso ) ) {
			accumulo = 0;
			return;
		}
		e.preventDefault();
		if ( blocco ) {
			return;
		}
		var ora = Date.now();
		if ( ora - ultimo > 300 ) {
			accumulo = 0;
		}
		ultimo = ora;
		accumulo += e.deltaY;
		if ( Math.abs( accumulo ) > 50 ) {
			vai( cur + verso );
			accumulo = 0;
		}
	}, { passive: false } );

	window.addEventListener( 'keydown', function ( e ) {
		if ( e.target.closest && e.target.closest( 'input, textarea, select, [contenteditable], .cmplz-cookiebanner' ) ) {
			return;
		}
		if ( [ 'ArrowDown', 'PageDown', ' ' ].indexOf( e.key ) > -1 && ! e.target.closest( 'button, a' ) ) {
			e.preventDefault();
			vai( cur + 1 );
		} else if ( [ 'ArrowUp', 'PageUp' ].indexOf( e.key ) > -1 ) {
			e.preventDefault();
			vai( cur - 1 );
		} else if ( 'Home' === e.key ) {
			vai( 0 );
		} else if ( 'End' === e.key ) {
			vai( S.length - 1 );
		}
	} );

	var inizioY = null;
	window.addEventListener( 'touchstart', function ( e ) {
		inizioY = e.touches[ 0 ].clientY;
	}, { passive: true } );
	window.addEventListener( 'touchend', function ( e ) {
		if ( null === inizioY ) {
			return;
		}
		var dy = inizioY - e.changedTouches[ 0 ].clientY;
		var verso = dy > 0 ? 1 : -1;
		if ( Math.abs( dy ) > 60 && alBordo( S[ cur ], verso ) ) {
			vai( cur + verso );
		}
		inizioY = null;
	}, { passive: true } );

	function daHash() {
		for ( var i = 0; i < S.length; i++ ) {
			if ( '#' + S[ i ].id === window.location.hash ) {
				return i;
			}
		}
		return -1;
	}
	window.addEventListener( 'hashchange', function () {
		var i = daHash();
		if ( i >= 0 ) {
			vai( i, true );
		}
	} );

	/* ---------- Tre novità: la voce accende il suo layer ---------- */

	var indice = radice.querySelector( '.ap2-idx' );
	if ( indice ) {
		var accendi = function ( k, si ) {
			indice.classList.toggle( 'fuoco', si );
			indice.querySelectorAll( '[data-k]' ).forEach( function ( x ) {
				x.classList.toggle( 'acceso', si && x.getAttribute( 'data-k' ) === k );
			} );
		};
		indice.querySelectorAll( 'button[data-k]' ).forEach( function ( b ) {
			var k = b.getAttribute( 'data-k' );
			b.addEventListener( 'mouseenter', function () { accendi( k, true ); } );
			b.addEventListener( 'focus', function () { accendi( k, true ); } );
			b.addEventListener( 'mouseleave', function () { accendi( k, false ); } );
			b.addEventListener( 'blur', function () { accendi( k, false ); } );
		} );
	}

	/* ---------- Agentica: la barra scrive le richieste e si accende la skill ---------- */

	var giro = 0;
	var scritto = radice.querySelector( '.ap2-barra .ap2-t' );
	var richieste = Array.prototype.slice.call( radice.querySelectorAll( '.ap2-esempi li' ) );
	var skill = Array.prototype.slice.call( radice.querySelectorAll( '.ap2-attive .ap2-sk' ) );

	function pausa( ms, g, poi ) {
		setTimeout( function () {
			if ( g === giro ) {
				poi();
			}
		}, ms );
	}

	function accendiSkill( k ) {
		skill.forEach( function ( s, i ) {
			s.classList.toggle( 'acceso', i === k );
		} );
	}

	function scrivi( g ) {
		if ( ! scritto || ! richieste.length ) {
			return;
		}
		var k = 0;
		var ciclo = function () {
			var voce = richieste[ k++ % richieste.length ];
			var frase = voce.textContent.trim();
			var i = 0;
			accendiSkill( -1 );
			var batti = function () {
				i++;
				scritto.textContent = frase.slice( 0, i );
				if ( i < frase.length ) {
					pausa( fermo ? 0 : 38, g, batti );
					return;
				}
				pausa( 400, g, function () {
					accendiSkill( Number( voce.getAttribute( 'data-skill' ) ) );
					pausa( 2400, g, cancella );
				} );
			};
			var cancella = function () {
				i--;
				scritto.textContent = frase.slice( 0, Math.max( i, 0 ) );
				if ( i > 0 ) {
					pausa( fermo ? 0 : 14, g, cancella );
					return;
				}
				pausa( 400, g, ciclo );
			};
			batti();
		};
		pausa( 900, g, ciclo );
	}

	/* ---------- Animazioni della schermata attiva ---------- */

	function avvia( id ) {
		giro++;
		if ( 'agentica' === id ) {
			scrivi( giro );
		}
	}

	/* ---------- Richiamatemi ---------- */

	var TESTI = {
		fatto: 'Fatto. Vi chiamiamo a breve.',
		senza_link: 'Aprite questa pagina dal link nella nostra mail, oppure rispondete direttamente alla mail.',
		errore: 'Non siamo riusciti a inviare la richiesta. Rispondete alla nostra mail o chiamateci.'
	};

	function parametri() {
		var cerca = new URLSearchParams( window.location.search );
		var dati = { c: cerca.get( 'c' ) || '' };
		[ 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term' ].forEach( function ( k ) {
			if ( cerca.get( k ) ) {
				dati[ k ] = cerca.get( k );
			}
		} );
		return dati;
	}

	radice.querySelectorAll( '[data-lidia-richiamami]' ).forEach( function ( box ) {
		var bottone = box.querySelector( '.ap2-richiama' );
		var esito = box.querySelector( '.ap2-esito' );
		if ( ! bottone || ! esito ) {
			return;
		}

		function scrivi( testo, chiudi ) {
			esito.textContent = testo;
			esito.hidden = false;
			if ( chiudi ) {
				bottone.hidden = true;
			}
		}

		bottone.addEventListener( 'click', function () {
			var dati = parametri();
			if ( ! dati.c ) {
				scrivi( TESTI.senza_link, false );
				return;
			}
			dati.pagina = window.location.pathname;
			bottone.disabled = true;

			fetch( bottone.getAttribute( 'data-rotta' ), {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				credentials: 'same-origin',
				body: JSON.stringify( dati )
			} )
				.then( function ( r ) {
					return r.json();
				} )
				.then( function ( risposta ) {
					if ( risposta && risposta.ok ) {
						scrivi( TESTI.fatto, true );
						window.dataLayer = window.dataLayer || [];
						window.dataLayer.push( {
							event: 'lidia_lead',
							tipo: 'prova',
							intento: 'anteprima',
							posizione: 'richiamami'
						} );
					} else {
						bottone.disabled = false;
						scrivi( TESTI.errore, false );
					}
				} )
				.catch( function () {
					bottone.disabled = false;
					scrivi( TESTI.errore, false );
				} );
		} );
	} );

	/* ---------- Partenza ---------- */

	var dalLink = daHash();
	vai( dalLink > 0 ? dalLink : 0, true );
}() );
