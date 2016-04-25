<?php
include_once( 'config.php' );
include_once( 'functions.php' );
/*
 * Search Proxy
 */
if ( ! empty( $_SERVER['QUERY_STRING'] ) ) {
	$type = ! empty ( $_GET['type'] ) ? urldecode( $_GET['type'] ) : 'google';
	$query = urldecode( $_GET['query'] );
	
	switch ( $type ) {
		case 'google':
			$startIndex = $_GET['startIndex'] ? $_GET['startIndex'] : 1;
			$content = google_search_results( $query, $startIndex );
			break;
		case 'people':
			$content = search_service_results( $query );
			break;
		case 'locations':
			$content = locations_results( $query );
			break;
	}
	
	if ( $content === false ) {
		echo "{ \"error\": \"Error retrieving JSON data\" }";
	} else {
		header( 'Content-type:application/json' );
		echo $content;
	}
} else {
	echo "{ \"error\": \"Error: query string required\" }";
}
?>
