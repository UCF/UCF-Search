<?php
if ( basename( $_SERVER['SCRIPT_FILENAME'] ) == 'config.tmpl.php' ) die( 'No Direct Loads Allowed' );

define('MENU_API_ROOT', 'path/to/main-site/menu/api/'); // The URL of the main site menu rest api.

define('TYPOGRAPHY_LINK', '<link rel="stylesheet" type="text/css" href="URL/TO/TYPOGRAPHY/CSS" />');

define('HEADER_MENU_ID', 52); // The ID of the main site header menu.
define('FOOTER_MENU_ID', 48); // The ID of the main site footer menu.
define('SOCIAL_MENU_ID', 50); // The ID of the main site social menu.

define('GSS_ID', ''); // Google Site Search ID
define('GOOGLE_API_KEY', ''); // Google API Key
define('GOOGLE_MAP_API_KEY', 'AIzaSyBTQqIr2iqXIphR51yd3dCjudO4Z4PKYxM'); // Google Map API Key

define('GOOGLE_SEARCH_API', 'https://www.googleapis.com/customsearch/v1?');
define('SEARCH_SERVICE_URL', 'http://searchdev.smca.ucf.edu/service.php');
define('LOCATIONS_SEARCH_URL', 'http://mapdev.ucf.edu/search/.json');
define('PROXY_URL', '/proxy.php');

define('LOCATIONS_ROOT_URL', 'http://mapdev.smca.ucf.edu');

define('SEARCH_SERVICE_RESULT_LIMIT', 4);

/* Parameters to whitelist for proxy 
 * (to prevent just anything from being passed in)
 **/
$whitelist = array(
	'q', // Google Search Terms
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
	'siteSearch',
	'siteSearchFilter',
	'sort',
	'start',
	'fields',
	'key', // Google API Param
	'type', // Proxy Param
	'search', // Search Service Params
	'limit',
	'extended' // Map API Param
);

define( 'PARAM_WHITELIST', serialize( $whitelist ) );

$placeholders = array(
	'Where can I eat on campus?',
);

define( 'PLACEHOLDERS', serialize( $placeholders ) );

?>
