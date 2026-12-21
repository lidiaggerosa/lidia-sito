/**
 * /lp/fascicolo-penale/ (21/12/2026): le funzioni una fase alla volta.
 * Dalle fasi (`.lidia-fp-fase`, il nome nell'h3) costruisce le schede e mostra solo la fase scelta.
 * Senza script le fasi restano tutte visibili. Nessuna dipendenza.
 */
(function () {
	'use strict';

	function avvia(contenitore) {
		var fasi = Array.prototype.slice.call(contenitore.querySelectorAll('.lidia-fp-fase'));
		if (fasi.length < 2) {
			return;
		}

		var barra = document.createElement('div');
		barra.className = 'lidia-fp-schede';
		barra.setAttribute('role', 'tablist');
		barra.setAttribute('aria-label', 'Fasi del procedimento');

		var schede = fasi.map(function (fase, i) {
			var titolo = fase.querySelector('h3');
			var nome = titolo ? titolo.textContent.trim() : 'Fase ' + (i + 1);
			var quante = fase.querySelectorAll('.lidia-fp-carta').length;
			var idScheda = 'lidia-fp-scheda-' + i;
			var idPannello = 'lidia-fp-pannello-' + i;

			var b = document.createElement('button');
			b.type = 'button';
			b.className = 'lidia-fp-scheda';
			b.id = idScheda;
			b.setAttribute('role', 'tab');
			b.setAttribute('aria-controls', idPannello);
			b.appendChild(document.createTextNode(nome));
			var conta = document.createElement('span');
			conta.className = 'lidia-fp-scheda-conta';
			conta.textContent = String(quante);
			b.appendChild(conta);

			fase.id = idPannello;
			fase.setAttribute('role', 'tabpanel');
			fase.setAttribute('aria-labelledby', idScheda);
			fase.setAttribute('tabindex', '0');

			b.addEventListener('click', function () { scegli(i, false); });
			b.addEventListener('keydown', function (e) {
				var n = null;
				if (e.key === 'ArrowRight') { n = (i + 1) % fasi.length; }
				if (e.key === 'ArrowLeft') { n = (i - 1 + fasi.length) % fasi.length; }
				if (e.key === 'Home') { n = 0; }
				if (e.key === 'End') { n = fasi.length - 1; }
				if (n !== null) { e.preventDefault(); scegli(n, true); }
			});

			barra.appendChild(b);
			return b;
		});

		function scegli(indice, fuoco) {
			schede.forEach(function (b, i) {
				var attiva = i === indice;
				b.setAttribute('aria-selected', attiva ? 'true' : 'false');
				b.setAttribute('tabindex', attiva ? '0' : '-1');
				fasi[i].hidden = !attiva;
			});
			if (fuoco) {
				schede[indice].focus();
			}
			// Su mobile la scheda scelta resta visibile nella riga che scorre.
			if (schede[indice].scrollIntoView && barra.scrollWidth > barra.clientWidth) {
				barra.scrollLeft = schede[indice].offsetLeft - 16;
			}
		}

		contenitore.insertBefore(barra, fasi[0]);
		contenitore.classList.add('is-schede');
		scegli(0, false);
	}

	function tutti() {
		var c = document.querySelectorAll('.lidia-fp-fasi');
		for (var i = 0; i < c.length; i++) {
			avvia(c[i]);
		}
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', tutti);
	} else {
		tutti();
	}
})();
