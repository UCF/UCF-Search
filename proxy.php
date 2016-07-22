<?php
/**
 * Provides fallback proxy for older browsers.
 * @author Jim Barnes
 * @since 1.0.0
 **/
include_once( 'config.php' );

if ( ! empty( $_SERVER['QUERY_STRING'] ) ) {
	$type = ! empty( $_GET['type'] ) ? urldecode( $_GET['type'] ) : 'google';
	unset( $_GET['type'] );
	$url = '';
	$params = http_build_query( $_GET );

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

	if ( $results === false ) {
		echo "{ \"error\": \"Error retrieving JSON data\" }";
	} else {
		header( 'Content-type:application/json' );
		echo $results;
	}
}
?>
