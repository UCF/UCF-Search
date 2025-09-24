<?php
require __DIR__ . '/vendor/autoload.php';

use Dotenv\Dotenv;

$dotenv = Dotenv::createImmutable( __DIR__ );
$dotenv->safeLoad();

include_once( 'config.php' );
include_once( 'functions.php' );
?>
<!DOCTYPE html>
<html lang="en-us">
	<head>
		<meta charset="utf-8">
		<meta http-equiv="X-UA-Compatible" content="IE=edge">
		<meta name="viewport" content="width=device-width, initial-scale=1">
		<base href="~">
		<title>UCF Search</title>
		<link href="<?php echo cache_bust( 'static/css/style.min.css' ); ?>" rel="stylesheet">
		<script type="text/javascript" id="ucfhb-script" src="//universityheader.ucf.edu/bar/js/university-header.js?use-1200-breakpoint=1"></script>
		<script type="text/javascript">
			window.CONFIG = {
				GOOGLE_SEARCH_API: '<?php echo GOOGLE_SEARCH_API; ?>',
				SEARCH_SERVICE_URL: '<?php echo SEARCH_SERVICE_URL; ?>',
				LOCATIONS_SEARCH_URL: '<?php echo LOCATIONS_SEARCH_URL; ?>',
				LOCATIONS_ROOT_URL: '<?php echo rtrim( LOCATIONS_ROOT_URL, '/' ); ?>/',
				SEARCH_SERVICE_RESULT_LIMIT: <?php echo SEARCH_SERVICE_RESULT_LIMIT; ?>,
				PLACEHOLDERS: <?php echo get_placeholders(); ?>,
				PARAM_WHITELIST: <?php echo get_whitelist(); ?>
			};
		</script>
	</head>
	<body>
		<div class="page-wrap">

			<?php include_once( 'header.php' ); ?>

			<main>
				<div class="page-content" ng-app="SearchUCFApp">
					<div class="search-container bg-faded py-4 py-sm-5">
						<div class="container">
							<div class="row align-items-lg-center">
								<div class="col-lg-4 col-xl-3">
									<h1 class="h2 text-uppercase mb-3 mb-lg-0">Search UCF</h1>
								</div>
								<div class="col-lg-8 col-xl-9">
									<div role="search">
										<gcse:searchbox enableAutoComplete="false"<?php echo get_search_args(); ?>></gcse:searchbox>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div class="container results-container mt-3 mb-5">
						<div class="row">
							<div class="col-lg-8 mb-5">
								<article>
									<gcse:searchresults></gcse:searchresults>
								</article>
							</div>
							<div class="col-lg-4 col-xl-3 offset-xl-1 mt-3 pl-lg-5 pl-xl-3" ng-controller="MainController as mainCtl">
								<location-results></location-results>
								<directory-results></directory-results>
							</div>
						</div>
					</div>
				</div>
			</main>

			<?php include_once( 'footer.php' ); ?>

		</div>
		<script src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.0/jquery.min.js" integrity="sha384-vtXRMe3mGCbOeY7l30aIg8H9p3GdeSe4IFlP6G8JMa7o7lXvnz3GFKzPxzJdPfGK" crossorigin="anonymous"></script>
		<script src="https://cdnjs.cloudflare.com/ajax/libs/tether/1.4.7/js/tether.min.js" integrity="sha384-CPFFlrdhp9pDDCqRqdTKNZ5oAHsnfnvHGt0CsRIeL5Gc7V/OkP1Y4w8zTxlV3mat" crossorigin="anonymous"></script>
		<script src="https://ajax.googleapis.com/ajax/libs/angularjs/1.4.10/angular.min.js"></script>
		<script src="<?php echo cache_bust( 'static/js/framework.min.js' ); ?>" type="text/javascript"></script>
		<script src="<?php echo cache_bust( 'static/js/ucfsearch.min.js' ); ?>" type="text/javascript"></script>
	</body>
</html>
