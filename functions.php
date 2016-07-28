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

?>
