<?php
include_once( 'config.php' );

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

function get_placeholders() {
	return json_encode( unserialize( PLACEHOLDERS ) );
}

function get_whitelist() {
	return json_encode( unserialize( PARAM_WHITELIST ) );
}

function get_fallback_google_results() {
	$whitelist = array_fill_keys( unserialize( PARAM_WHITELIST ), null );

	$get_params = array_intersect_key( $_GET, $whitelist );
	$get_params['key'] = GOOGLE_API_KEY;
	$get_params['cx'] = GSS_ID;
	$params = http_build_query( $get_params );
	$url =  GOOGLE_SEARCH_API . '?' . $params;

	$opts = array(
		'http' => array(
			'method'  => 'GET',
			'timeout' => 15
		)
	);

	$context = stream_context_create( $opts );

	$results = file_get_contents( $url, false, $context );

	$retval = json_decode( $results );

	$retval->pagination = get_fallback_google_pagination( $retval );

	return $retval;
}

function get_fallback_google_pagination( $results ) {
	$retval = [];

	$whitelist = array_fill_keys( unserialize( PARAM_WHITELIST ), null );
	$params = array_intersect_key( $_GET, $whitelist );

	$nextPage = $params;
	$prevPage = $params;
	$pageParam = $params;

	if ( $results->queries->nextPage ) {
		$nextPage['start'] = $results->queries->nextPage[0]->startIndex;
		$retval['nextPage'] = './?' . http_build_query( $nextPage );
	}

	if ( $results->queries->previousPage ) {
		$prevPage['start'] = $results->queries->previousPage[0]->start;
		$retval['prevPage'] = './?' . http_build_query( $prevPage );
	}

	$currentPage = ceil( $results->queries->request[0]->startIndex / 10 );
	$pageCount = ceil( $results->searchInformation->totalResults / 10 );
	$startPage = $currentPage < 6 ? 1 : $currentPage - 5;
	$endPage = $pageCount < 10 ? $pageCount : $startPage + 10;
	$retval['pages'] = [];

	for( $i = $startPage; $i < $endPage; $i++ ) {
		$pageParam ['start'] = ( $i - 1 ) * 10 + 1;
		$retval['pages'][$i] = './?' .  http_build_query( $pageParam );
	}

	return $retval;
}

?>
