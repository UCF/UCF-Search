<?php
if ( basename( $_SERVER['SCRIPT_FILENAME'] ) == 'config.tmpl.php' ) die( 'No Direct Loads Allowed' );

define('MENU_API_ROOT', 'path/to/main-site/menu/api/'); // The URL of the main site menu rest api.

define('HEADER_MENU_ID', 52); // The ID of the main site header menu.
define('FOOTER_MENU_ID', 48); // The ID of the main site footer menu.
define('SOCIAL_MENU_ID', 50); // The ID of the main site social menu.

define('GSS_ID', ''); // Google Site Search ID
define('GOOGLE_API_KEY', ''); // Google API Key

define('GOOGLE_SEARCH_API', 'https://www.googleapis.com/customsearch/v1?');
define('SEARCH_SERVICE_URL', 'http://searchdev.smca.ucf.edu/service.php');
define('LOCATIONS_SEARCH_URL', 'http://mapdev.ucf.edu/search/.json');
define('PROXY_URL', 'http://' . $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI'] . 'proxy.php');

define('LOCATIONS_ROOT_URL', 'http://mapdev.smca.ucf.edu');

define('SEARCH_SERVICE_RESULT_LIMIT', 4);

?>
