<?php
if ( basename( $_SERVER['SCRIPT_FILENAME'] ) == 'config.tmpl.php' ) die( 'No Direct Loads Allowed' );

define( 'DEBUG', false ); // Enable for instant cache-busting of included CSS/JS.

define('MENU_API_ROOT', 'https://www.ucf.edu/wp-json/ucf-rest-menus/v1/menus/'); // The URL of the main site menu rest api.

define('HEADER_MENU_ID', 23); // The ID of the main site header menu.
define('FOOTER_MENU_ID', 24); // The ID of the main site footer menu.
define('SOCIAL_MENU_ID', 26); // The ID of the main site social menu.

define('GOOGLE_SEARCH_API', ''); // Google Custom Search API Key

define('SEARCH_SERVICE_URL', 'https://search.ucf.edu/service.php');
define('LOCATIONS_SEARCH_URL', 'https://map.ucf.edu/search/.json');

define( 'LOCATIONS_ROOT_URL', 'https://map.ucf.edu' );

define('SEARCH_SERVICE_RESULT_LIMIT', 3);
/* Parameters to whitelist for proxy
 * (to prevent just anything from being passed in)
 **/
$whitelist = array(
	'q', // Google Search Terms
	'as_oq', // Google API Param
	'c2coff',
	'cr',
	'cref',
	'cx',
	'dateRestrict',
	'exactTerms',
	'excludeTerms',
	'fileType',
	'filter',
	'gl',
	'googlehost',
	'highRange',
	'hl',
	'hq',
	'imgColorType',
	'imgDominantColor',
	'imgSize',
	'imgType',
	'linkSite',
	'lowRange',
	'lr',
	'num',
	'orTerms',
	'relatedSite',
	'rights',
	'safe',
	'searchType',
	'siteSearch', // Google API Param
	'siteSearchFilter',
	'sort',
	'sort_by', // Google API Param
	'start',
	'fields',
	'key', // Google API Param
	'type', // Proxy Param
	'search', // Search Service Params
	'limit',
	'extended', // Map API Param
	'webSearchQueryAddition' // Google API Param
);

define( 'PARAM_WHITELIST', serialize( $whitelist ) );

$placeholders = array(
	'Where can I eat on campus?',
);

define( 'PLACEHOLDERS', serialize( $placeholders ) );
?>
