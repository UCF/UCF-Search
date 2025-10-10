<?php
use Dotenv\Dotenv;

$dotenv = Dotenv::createImmutable(__DIR__);
$dotenv->load();

if ( basename( $_SERVER['SCRIPT_FILENAME'] ) == 'config.php' ) die( 'No Direct Loads Allowed' );

define( 'DEBUG', $_ENV['DEBUG'] ); // Enable for instant cache-busting of included CSS/JS.

define( 'MENU_API_ROOT', $_ENV['MENU_API_ROOT'] ); // The URL of the main site menu rest api.

define( 'HEADER_MENU_ID', $_ENV['HEADER_MENU_ID'] ); // The ID of the main site header menu.
define( 'FOOTER_MENU_ID', $_ENV['FOOTER_MENU_ID'] ); // The ID of the main site footer menu.
define( 'SOCIAL_MENU_ID', $_ENV['SOCIAL_MENU_ID'] ); // The ID of the main site social menu.

define( 'GOOGLE_MAP_API_KEY', $_ENV['GOOGLE_MAP_API_KEY'] );
define( 'GOOGLE_SEARCH_API', $_ENV['GOOGLE_SEARCH_API'] ); // Google Custom Search API Key

define( 'SEARCH_SERVICE_URL', $_ENV['SEARCH_SERVICE_URL'] );
define( 'LOCATIONS_SEARCH_URL', $_ENV['LOCATIONS_SEARCH_URL'] );

define( 'LOCATIONS_ROOT_URL', $_ENV['LOCATIONS_ROOT_URL'] );

define( 'SEARCH_SERVICE_RESULT_LIMIT', $_ENV['SEARCH_SERVICE_RESULT_LIMIT'] );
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

$placeholders = explode( ',', $_ENV['PLACEHOLDERS'] );

define( 'PLACEHOLDERS', serialize( $placeholders ) );
?>
