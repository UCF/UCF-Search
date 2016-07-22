<?php
/**
 * Provides fallback proxy for older browsers.
 * @author Jim Barnes
 * @since 1.0.0
 **/
include_once( 'config.php' );

if ( ! empty( $_SERVER['QUERY_STRING'] ) ) {
	$whitelist = array_fill_keys( unserialize( PARAM_WHITELIST ), null );

	$get_params = array_intersect_key( $_GET, $whitelist );

	$type = ! empty( $get_params['type'] ) ? urldecode( $get_params['type'] ) : 'google';
	unset( $get_params['type'] );

	$url = '';
	$params = http_build_query( $get_params );

	switch( $type ) {
		case 'google':
			$url =  GOOGLE_SEARCH_API . '?' . $params;
			break;
		case 'directory':
			$url = SEARCH_SERVICE_URL . '?' . $params;
			break;
		case 'location':
			$url = LOCATIONS_SEARCH_URL . '?' . $params;
			break;
	}

	$opts = array(
		'http' => array(
			'method'  => 'GET',
			'timeout' => 15
		)
	);

	$context = stream_context_create( $opts );

	$results = file_get_contents( $url, false, $context );

	header( 'Content-type:application/json' );

	if ( $results === false ) {
		echo "{ \"error\": \"Error retrieving JSON data\" }";
	} else {
		echo $results;
	}
}
?>
