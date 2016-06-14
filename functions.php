<?php
if ( basename( $_SERVER['SCRIPT_FILENAME'] ) == 'functions.php' ) die( 'No Direct Loads Allowed' );
/*
 * Returns standard object of menu data.
 */ 
function get_nav_items( $menu_id ) {
	$opts = array(
		'http' => array(
			'timeout' => 15
		)
	);
	
	$context = stream_context_create( $opts );
	
	$result = file_get_contents( MENU_API_ROOT . $menu_id, false, $context );
	
	return json_decode( $result );
}

/*
 * Returns UCF Main Site Main Nav
 */
function get_header_menu() {
	return get_nav_items( HEADER_MENU_ID );
}
/*
 * Return UCF Main Site Footer Nav
 */
function get_footer_menu() {
	return get_nav_items( FOOTER_MENU_ID );
}

/*
 * Returns UCF Main Site Social Nav
 */
function get_social_menu() {
	return get_nav_items( SOCIAL_MENU_ID );
}

/*
 * Retrieve Google Results
 */
function google_search_results( $query, $startIndex ) {
	$query_string = http_build_query( array( 
		'key'   => GOOGLE_API_KEY,
		'cx'    => GSS_ID,
		'q'     => $query,
		'start' => $startIndex
	));
	
	$search_url = GOOGLE_SEARCH_API . $query_string;
	
	$opts = array(
		'http' => array(
			'method'  => 'GET',
			'timeout' => 15
		)
	);
	
	$context = stream_context_create( $opts );
	
	$result_file = file_get_contents( $search_url, false, $context );
	
	return $result_file;
}

function search_service_results( $query ) {
	$query = http_build_query( array( 
		'search' => $query,
		'limit'  => 5
	));
	
	$search_url = SEARCH_SERVICE_URL . '?' . $query;
	
	$opts = array(
		'http' => array(
			'method'  => 'GET',
			'timeout' => 15
		)
	);
	
	$context = stream_context_create( $opts );
	
	$result_file = file_get_contents( $search_url, false, $context );
	
	$results = json_decode( $result_file );
	
	foreach( $results->results as $key=>$result ) {
		if ( $result->first_name == null && $result->last_name == null ) {
			unset( $results->results[$key] );
		}
	}
	
	return json_encode( $results );
}

function locations_results( $query ) {
	$query = http_build_query( array(
		'q' => $query
	) );
	
	$search_url = LOCATIONS_SEARCH_URL . '?' . $query;
	
	$opts = array(
		'http' => array(
			'method' => 'GET',
			'timeout' => 15
		)
	);
	
	$context = stream_context_create( $opts );
	
	$results_file = file_get_contents( $search_url, false, $context );
	
	return $results_file;
}

?>
