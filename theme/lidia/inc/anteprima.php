<?php
/**
 * Anteprima nuova Lidia — il pulsante «Richiamatemi» di /lp/anteprima-studi/ (09/12/2026).
 *
 * La landing è chiusa: la ricevono circa 30 clienti, con una mail personale di Emanuela.
 * Ogni link porta ?c=<id del contatto in Delera>. Al clic il browser chiama
 * POST /wp-json/lidia/v1/richiamami e il tema inoltra la richiesta al webhook «prova» di Delera,
 * con form_origine «Anteprima nuova Lidia — Richiamatemi»: in Delera il workflow la riconosce
 * da lì e assegna la chiamata. Nessun dato personale passa dal sito, solo l'id.
 *
 * Consegna, riprove e coda: inc/delera.php.
 *
 * @package lidia
 */

defined( 'ABSPATH' ) || exit;

/** Quante richieste per ora da uno stesso indirizzo. */
const LIDIA_RICHIAMAMI_TETTO = 10;

/**
 * Ripulisce l'id del contatto Delera: solo lettere e cifre, 8–40 caratteri.
 *
 * @param mixed $id Valore grezzo.
 * @return string Id valido o stringa vuota.
 */
function lidia_richiamami_id( $id ) {
	$id = is_string( $id ) ? trim( $id ) : '';

	return preg_match( '/^[A-Za-z0-9]{8,40}$/', $id ) ? $id : '';
}

/**
 * Le chiavi di campagna accettate, ripulite.
 *
 * @param array $dati Parametri della richiesta.
 * @return array<string, string>
 */
function lidia_richiamami_campagna( $dati ) {
	$campagna = array();

	foreach ( array( 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term' ) as $chiave ) {
		if ( isset( $dati[ $chiave ] ) && is_string( $dati[ $chiave ] ) && '' !== $dati[ $chiave ] ) {
			$campagna[ $chiave ] = substr( sanitize_text_field( $dati[ $chiave ] ), 0, 120 );
		}
	}

	return $campagna;
}

/**
 * Troppe richieste dallo stesso indirizzo nell'ultima ora?
 *
 * @return bool
 */
function lidia_richiamami_troppe() {
	$ip     = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '';
	$chiave = 'lidia_richiamami_ip_' . md5( $ip . wp_salt( 'nonce' ) );
	$volte  = (int) get_transient( $chiave );

	if ( $volte >= LIDIA_RICHIAMAMI_TETTO ) {
		return true;
	}

	set_transient( $chiave, $volte + 1, HOUR_IN_SECONDS );

	return false;
}

/**
 * Riceve il clic e inoltra a Delera.
 *
 * @param WP_REST_Request $richiesta Richiesta.
 * @return WP_REST_Response
 */
function lidia_richiamami_rest( $richiesta ) {
	$dati = $richiesta->get_json_params();
	$dati = is_array( $dati ) ? $dati : array();
	$id   = lidia_richiamami_id( isset( $dati['c'] ) ? $dati['c'] : '' );

	if ( '' === $id ) {
		return new WP_REST_Response( array( 'ok' => false, 'motivo' => 'link' ), 200 );
	}

	if ( lidia_richiamami_troppe() ) {
		return new WP_REST_Response( array( 'ok' => false, 'motivo' => 'frequenza' ), 200 );
	}

	// Doppio clic, o pagina riaperta: una sola richiesta all'ora per contatto.
	$gia = 'lidia_richiamami_' . $id;

	if ( get_transient( $gia ) ) {
		return new WP_REST_Response( array( 'ok' => true ), 200 );
	}

	$pagina = isset( $dati['pagina'] ) && is_string( $dati['pagina'] ) ? substr( sanitize_text_field( $dati['pagina'] ), 0, 200 ) : '';

	$payload = array(
		'tipo'             => 'prova',
		'intento'          => 'anteprima',
		'azione'           => 'richiamami',
		'form_origine'     => 'Anteprima nuova Lidia — Richiamatemi',
		'delera_contatto'  => $id,
		'pagina'           => $pagina,
		'campagna'         => lidia_richiamami_campagna( $dati ),
		'lingua'           => 'it',
		'inviato_il'       => current_time( 'c' ),
	);

	if ( ! lidia_delera_invia( $payload ) ) {
		lidia_delera_accoda( $payload, 0 );
	}

	set_transient( $gia, 1, HOUR_IN_SECONDS );

	return new WP_REST_Response( array( 'ok' => true ), 200 );
}

/** Registra la rotta. */
function lidia_richiamami_rotta() {
	register_rest_route(
		'lidia/v1',
		'/richiamami',
		array(
			'methods'             => 'POST',
			'callback'            => 'lidia_richiamami_rest',
			'permission_callback' => '__return_true',
		)
	);
}
add_action( 'rest_api_init', 'lidia_richiamami_rotta' );
