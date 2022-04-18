<?php
include_once( 'config.php' );

if ( basename( $_SERVER['SCRIPT_FILENAME'] ) == 'functions.php' ) die( 'No Direct Loads Allowed' );


/**
 * Returns the application version from package.json.
 *
 * @since 2.1.0
 * @author Jo Dickson
 * @return string
 */
function get_version() {
	$version = '';

	$packages_file = file_get_contents( 'package.json' );
	if ( $packages_file ) {
		$packages_json = json_decode( $packages_file );
		$version = $packages_json->version;
	}

	return $version;
}

/**
 * Returns a cache busting string for use in
 * included CSS, JS URLs.
 *
 * @since 2.1.0
 * @author Jo Dickson
 * @return string
 */
function get_cache_bust_str() {
	$cb = get_version();

	if ( ! $cb || ( defined( 'DEBUG' ) && DEBUG === true ) ) {
		$cb = date( 'YmdHis' );
	}

	return $cb;
}

/**
 * Returns a cache-busted version of the given URL.
 *
 * @since 2.1.0
 * @author Jo Dickson
 * @param string $url Relative or absolute URL for a static asset
 * @return string Cache-busted URL
 */
function cache_bust( $url ) {
	$url_query_params = parse_url( $url, PHP_URL_QUERY );
	$separator = $url_query_params ? '&' : '?';
	$cb = 'v=' . get_cache_bust_str();
	return $url . $separator . $cb;
}

/**
 * Given a URL, returns the contents of that location as a string.
 *
 * @since 2.0.4
 * @param string $url URL to request + return data from
 * @param array $curl_args Custom arguments to pass to cURL request
 * @return mixed External contents as a string, or false on failure
 */
function fetch_external_contents( $url, $curl_args=array() ) {
	$curl_defaults = array(
		CURLOPT_RETURNTRANSFER => true, // actually return the external contents instead of a success/failure boolean
		CURLOPT_FOLLOWLOCATION => true, // follow redirects
		CURLOPT_HTTP_VERSION   => CURL_HTTP_VERSION_1_1, // use HTTP 1.1
		CURLOPT_CONNECTTIMEOUT => 15, // set a timeout
	);

	$curl_args = ( empty( $curl_args ) ) ? $curl_defaults : array_merge( $curl_defaults, $curl_args );

	$ch        = curl_init( $url );
	curl_setopt_array( $ch, $curl_args );
	$retval    = curl_exec( $ch );
	$http_code = curl_getinfo( $ch, CURLINFO_HTTP_CODE );
	$error     = curl_errno( $ch );
	curl_close( $ch );

	if ( $error > 0 || $http_code >= 400 ) {
		$retval = false;
	}

	return $retval;
}

/*
 * Returns standard object of menu data.
 */
function get_nav_items( $menu_id ) {
	$result = fetch_external_contents( MENU_API_ROOT . $menu_id );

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

function get_search_args() {
	$search_args = "";

	if( isset( $_GET["sitesearch"] ) ) {
		$search_args .= ' as_sitesearch="' . htmlspecialchars( $_GET["sitesearch"] ) . '"';
	}

	if( isset( $_GET["as_oq"] ) ) {
		$search_args .= ' as_oq="' . htmlspecialchars( $_GET["as_oq"] ) . '"';
	}

	if( isset( $_GET["sort_by"] ) ) {
		$search_args .= ' sort_by="' . htmlspecialchars( $_GET["sort_by"] ) . '"';
	}

	if( isset( $_GET["webSearchQueryAddition"] ) ) {
		$search_args .= ' webSearchQueryAddition="' . htmlspecialchars( $_GET["webSearchQueryAddition"] ) . '"';
	}

	return $search_args;
}

?>
