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

function display_social_menu( $items ) {
	ob_start();
?>
	<div class="social-menu">
	<?php foreach ( $items as $item ) : $icon = get_social_icon( $item->url ); ?>
		<a href="<?php echo $item->url; ?>" class="social-menu-link ga-event-link">
			<span class="social-menu-icon <?php echo $icon; ?>"></span>
		</a>
	<?php endforeach; ?>
	</div>
<?php

	echo ob_get_clean();
}

function get_social_icon( $item_slug ) {
	switch( true ) {
		case stristr( $item_slug, 'facebook' ):
			return 'fa fa-facebook';
		case stristr( $item_slug, 'twitter' ):
			return 'fa fa-twitter';
		case stristr( $item_slug, 'google' ):
			return 'fa fa-google-plus';
		case stristr( $item_slug, 'linkedin' ):
			return 'fa fa-linkedin';
		case stristr( $item_slug, 'instagram' ):
			return 'fa fa-instagram';
		case stristr( $item_slug, 'pinterest' ):
			return 'fa fa-pinterest-p';
		case stristr( $item_slug, 'youtube' ):
			return 'fa fa-youtube';
		case stristr( $item_slug, 'flickr' ):
			return 'fa fa-flickr';
		case stristr( $item_slug, 'vine' ):
			return 'fa fa-vine';
		case stristr( $item_slug, 'social' ):
			return 'fa fa-share-alt';
		default:
			return 'fa fa-pencil';
	}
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
	$retval = array();

	$whitelist = array_fill_keys( unserialize( PARAM_WHITELIST ), null );
	$params = array_intersect_key( $_GET, $whitelist );

	$nextPage = $prevPage = $pageParam = $params;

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
	$retval['pages'] = array();

	for( $i = $startPage; $i < $endPage; $i++ ) {
		$pageParam['start'] = ( $i - 1 ) * 10 + 1;
		$retval['pages'][$i] = './?' .  http_build_query( $pageParam );
	}

	return $retval;
}

?>
