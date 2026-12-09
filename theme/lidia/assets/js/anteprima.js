/**
 * Anteprima nuova Lidia — /lp/anteprima-studi/ (09/12/2026).
 *
 * «Richiamatemi»: un clic, nessun dato da scrivere. Il link personale della mail porta
 * ?c=<id del contatto in Delera>; il tema lo inoltra a Delera (inc/anteprima.php).
 * All'invio: evento `lidia_lead` con intento `anteprima`, come gli altri moduli.
 * Comparsa dei blocchi quando entrano nello schermo (IntersectionObserver), spenta con «riduci movimento».
 * (Le novità a schede cliccabili sono state tolte il 09/12: da mobile non funzionavano.)
 * Novità: nella barra della chat le richieste di esempio si scrivono e si cancellano, a ciclo.
 */
( function () {
	'use strict';

	/* ---------- Chat unica: le richieste di esempio si scrivono nella barra, una dopo l'altra ---------- */

	var BATTUTA = 38; // ms per lettera scritta
	var CANCELLA = 16; // ms per lettera cancellata
	var PAUSA_PIENA = 2000; // richiesta completa sullo schermo
	var PAUSA_VUOTA = 400; // barra vuota prima della richiesta successiva

	document.querySelectorAll( '.lidia-ap-chat' ).forEach( function ( chat ) {
		var testo = chat.querySelector( '.lidia-ap-chat-scritto' );
		var richieste = Array.prototype.map.call( chat.querySelectorAll( '.lidia-ap-chat-esempi li' ), function ( li ) {
			return li.textContent.trim();
		} );
		var fermoMovimento = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

		// Senza animazione resta scritta la prima richiesta, come nell'HTML.
		if ( ! testo || richieste.length < 2 || fermoMovimento || ! ( 'IntersectionObserver' in window ) ) {
			return;
		}

		var indice = 0;
		var lettere = richieste[ 0 ].length;
		var scrive = false;
		var attivo = false;
		var timer = null;

		function passo() {
			if ( ! attivo ) {
				return;
			}
			var frase = richieste[ indice ];

			if ( scrive ) {
				lettere++;
				testo.textContent = frase.slice( 0, lettere );
				if ( lettere >= frase.length ) {
					scrive = false;
					timer = setTimeout( passo, PAUSA_PIENA );
					return;
				}
				timer = setTimeout( passo, BATTUTA );
				return;
			}

			lettere--;
			testo.textContent = frase.slice( 0, Math.max( lettere, 0 ) );
			if ( lettere <= 0 ) {
				indice = ( indice + 1 ) % richieste.length;
				scrive = true;
				timer = setTimeout( passo, PAUSA_VUOTA );
				return;
			}
			timer = setTimeout( passo, CANCELLA );
		}

		new IntersectionObserver( function ( voci ) {
			voci.forEach( function ( voce ) {
				if ( voce.isIntersecting && ! attivo ) {
					attivo = true;
					timer = setTimeout( passo, PAUSA_PIENA );
				} else if ( ! voce.isIntersecting && attivo ) {
					attivo = false;
					clearTimeout( timer );
				}
			} );
		}, { threshold: 0.5 } ).observe( chat );
	} );

	/* ---------- Schermata della nuova Lidia: si raddrizza mentre si scorre ---------- */

	// --ap-inclina va da 1 (schermata inclinata, appena entra dal basso) a 0 (dritta, a metà schermo).
	var scene = Array.prototype.slice.call( document.querySelectorAll( '[data-lidia-inclina]' ) );
	var fermaInclina = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

	if ( scene.length && ! fermaInclina ) {
		var inAttesa = false;

		var aggiorna = function () {
			inAttesa = false;
			var alto = window.innerHeight;
			scene.forEach( function ( scena ) {
				var r = scena.getBoundingClientRect();
				// 0 quando la cima della schermata è in fondo allo schermo, 1 quando è a metà schermo
				var p = ( alto - r.top ) / ( alto * 0.5 );
				p = Math.max( 0, Math.min( 1, p ) );
				var figura = scena.querySelector( '.lidia-ap-piattaforma-schermata' );
				if ( figura ) {
					figura.style.setProperty( '--ap-inclina', ( 1 - p ).toFixed( 3 ) );
				}
			} );
		};

		var chiedi = function () {
			if ( ! inAttesa ) {
				inAttesa = true;
				window.requestAnimationFrame( aggiorna );
			}
		};

		window.addEventListener( 'scroll', chiedi, { passive: true } );
		window.addEventListener( 'resize', chiedi );
		aggiorna();
	}

	/* ---------- Comparsa dei blocchi all'ingresso nello schermo ---------- */

	var RIVELA = [
		'.lidia-ap-hero-testo > *',
		'.lidia-anteprima h2',
		'.lidia-ap-sottotitolo',
		'.lidia-ap-intestazione p',
		'.lidia-ap-moduli .lidia-ap-testo > *',
		'.lidia-ap-principale',
		'.lidia-ap-novita-voce',
		'.lidia-ap-quattro li',
		'.lidia-ap-strumenti-elenco li',
		'.lidia-ap-materia',
		'.lidia-ap-tappe li',
		'.lidia-ap-strada',
		'.lidia-ap-contatto .lidia-ap-testo > *'
	];
	var RIVELA_ZOOM = [];
	var fermo = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

	if ( 'IntersectionObserver' in window && ! fermo && document.querySelector( '.lidia-anteprima' ) ) {
		document.documentElement.classList.add( 'lidia-ap-js' );

		var osserva = new IntersectionObserver( function ( voci ) {
			voci.forEach( function ( voce ) {
				if ( voce.isIntersecting ) {
					voce.target.classList.add( 'lidia-ap-visibile' );
					osserva.unobserve( voce.target );
				}
			} );
		}, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 } );

		function prepara( selettore, zoom ) {
			document.querySelectorAll( selettore ).forEach( function ( el ) {
				if ( el.classList.contains( 'lidia-ap-rivela' ) ) {
					return;
				}

				// Fratelli che compaiono insieme: un piccolo ritardo a scalare, fino a 0,4 s.
				var i = 0;
				var p = el;
				while ( ( p = p.previousElementSibling ) ) {
					i++;
				}

				el.classList.add( 'lidia-ap-rivela' );
				if ( zoom ) {
					el.classList.add( 'lidia-ap-rivela-zoom' );
				}
				el.style.setProperty( '--ap-ritardo', Math.min( i * 0.08, 0.4 ) + 's' );
				osserva.observe( el );
			} );
		}

		RIVELA.forEach( function ( s ) {
			prepara( s, false );
		} );
		RIVELA_ZOOM.forEach( function ( s ) {
			prepara( s, true );
		} );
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

	document.querySelectorAll( '[data-lidia-richiamami]' ).forEach( function ( box ) {
		var bottone = box.querySelector( '.lidia-ap-richiamami' );
		var esito = box.querySelector( '.lidia-ap-richiamami-esito' );

		if ( ! bottone || ! esito ) {
			return;
		}

		function mostra( testo, chiudi ) {
			esito.textContent = testo;
			esito.hidden = false;

			if ( chiudi ) {
				bottone.hidden = true;
			}
		}

		bottone.addEventListener( 'click', function () {
			var dati = parametri();

			if ( ! dati.c ) {
				mostra( TESTI.senza_link, false );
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
						mostra( TESTI.fatto, true );
						window.dataLayer = window.dataLayer || [];
						window.dataLayer.push( {
							event: 'lidia_lead',
							tipo: 'prova',
							intento: 'anteprima',
							posizione: 'richiamami'
						} );
					} else {
						bottone.disabled = false;
						mostra( TESTI.errore, false );
					}
				} )
				.catch( function () {
					bottone.disabled = false;
					mostra( TESTI.errore, false );
				} );
		} );
	} );
}() );
