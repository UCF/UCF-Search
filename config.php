<?php
if ( basename( $_SERVER['SCRIPT_FILENAME'] ) == 'config.tmpl.php' ) die( 'No Direct Loads Allowed' );

define('MENU_API_ROOT', 'http://www.ucf.edu/wp-json/ucf-rest-menus/v1/menus/'); // The URL of the main site menu rest api.

define('TYPOGRAPHY_LINK', '<link rel="stylesheet" type="text/css" href="https://cloud.typography.com/730568/7174352/css/fonts.css" />');

define('HEADER_MENU_ID', 52); // The ID of the main site header menu.
define('FOOTER_MENU_ID', 48); // The ID of the main site footer menu.
define('SOCIAL_MENU_ID', 50); // The ID of the main site social menu.

define('GSS_ID', '009331416013567697279:wjbyjbvcq8o');
define('GOOGLE_API_KEY', 'AIzaSyCMGfdDaSfjqv5zYoS0mTJnOT3e9MURWkU');
define('GOOGLE_MAP_API_KEY', 'AIzaSyBTQqIr2iqXIphR51yd3dCjudO4Z4PKYxM');

// https://api.cognitive.microsoft.com/bingcustomsearch/v7.0/search?q=&customconfig=2019421385&mkt=en-US&safesearch=Moderate&count=10&offset=0

define('BING_SEARCH_API', 'https://api.cognitive.microsoft.com/bingcustomsearch/v7.0/search');
define('BING_CONFIG_ID', '2019421385');
define('BING_SUBSCRIPTION_KEY', 'f6f9eab2aba44530a8472cd4cf060fee');

define('GOOGLE_SEARCH_API', 'https://www.googleapis.com/customsearch/v1?');
define('SEARCH_SERVICE_URL', 'https://searchqa.smca.ucf.edu/service.php');
define('LOCATIONS_SEARCH_URL', 'https://mapqa.smca.ucf.edu/search/.json');
define('PROXY_URL', 'http://' . $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI'] . 'proxy.php');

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
