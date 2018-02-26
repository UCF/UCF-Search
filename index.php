<?php
include_once('config.php');
include_once('functions.php');
?>
<!DOCTYPE html>
<html lang="en-us">
	<head>
		<meta charset="utf-8">
		<meta http-equiv="X-UA-Compatible" content="IE=edge">
		<meta name="viewport" content="width=device-width, initial-scale=1">
		<base href="~">
		<title>UCF Search</title>
		<?php echo TYPOGRAPHY_LINK; ?>
		<link href="static/css/style.min.css" rel="stylesheet">
		<script type="text/javascript" id="ucfhb-script" src="//universityheader.ucf.edu/bar/js/university-header.js?use-1200-breakpoint=1"></script>
		<script type="text/javascript">
			window.CONFIG = {
				GOOGLE_SEARCH_API: '<?php echo GOOGLE_SEARCH_API; ?>',
				SEARCH_SERVICE_URL: '<?php echo SEARCH_SERVICE_URL; ?>',
				LOCATIONS_SEARCH_URL: '<?php echo LOCATIONS_SEARCH_URL; ?>',
				LOCATIONS_ROOT_URL: '<?php echo LOCATIONS_ROOT_URL; ?>',
				GSS_KEY: '<?php echo GSS_ID; ?>',
				GOOGLE_API_KEY: '<?php echo GOOGLE_API_KEY; ?>',
				SEARCH_SERVICE_RESULT_LIMIT: <?php echo SEARCH_SERVICE_RESULT_LIMIT; ?>,
				PROXY_URL: '<?php echo PROXY_URL; ?>',
				PLACEHOLDERS: <?php echo get_placeholders(); ?>,
				PARAM_WHITELIST: <?php echo get_whitelist(); ?>
			};
		</script>
		<!--[if lt IE 9]>
		<script type="text/javascript">
			window.location = "fallback/" + window.location.search;
		</script>
		<![endif]-->
	</head>
	<body>
		<?php include_once('header.php'); ?>
		<div class="page-content" ng-app="SearchUCFApp">
			<div>
				<div class="search-container bg-faded">
					<div class="container">
						<div class="row py-2">
							<div class="col-md-3">
								<h1 class="h2 text-uppercase">Search UCF</h1>
							</div>
							<div class="col-md-9">
								<gcse:searchbox></gcse:searchbox>
							</div>
						</div>
					</div>
				</div>
				<div class="container results-container mt-3" ng-controller="MainController as mainCtl">
					<div class="row">
						<div class="col-md-8">
							<article role="main">
								<gcse:searchresults></gcse:searchresults>
							</article>
						</div>
						<div class="col-md-3 offset-md-1 mt-3" ng-cloak ng-show="mainCtl.searchQuery.length > 2">
							<article>
								<location-results></location-results>
								<directory-results></directory-results>
							</article>
						</div>
					</div>
				</div>
			</div>
		</div>
		<?php include_once('footer.php'); ?>
		<script src="https://code.jquery.com/jquery-3.1.1.min.js" integrity="sha256-hVVnYaiADRTO2PzUGmuLJr8BLUSjGIZsDYGmIJLv2b8=" crossorigin="anonymous"></script>
		<script src="https://cdnjs.cloudflare.com/ajax/libs/tether/1.4.0/js/tether.min.js" integrity="sha384-DztdAPBWPRXSA/3eYEEUWrWCy7G5KFbe8fFjk5JAIxUYHKkDx6Qin1DkWx51bBrb" crossorigin="anonymous"></script>
		<script src="https://cdn.ucf.edu/athena-framework/v1.0.0-beta.8/js/framework.min.js"></script>
		<script src="https://ajax.googleapis.com/ajax/libs/angularjs/1.4.10/angular.min.js"></script>
		<script src="static/js/ng-map.min.js" type="text/javascript"></script>
		<script src="https://maps.google.com/maps/api/js?key=<?php echo GOOGLE_MAP_API_KEY; ?>" type="text/javascript"></script>
		<script src="static/js/ucfsearch.min.js" type="text/javascript"></script>

		<script>
			(function() {
				var cx = '009331416013567697279:cepteg1vnaa';
				var gcse = document.createElement('script');
				gcse.type = 'text/javascript';
				gcse.async = true;
				gcse.src = 'https://cse.google.com/cse.js?cx=' + cx;
				var s = document.getElementsByTagName('script')[0];
				s.parentNode.insertBefore(gcse, s);
			})();

			(function() {
				var $searchContainer;

				function setWindowHash() {
					window.location.hash = '?q=' + $searchContainer.find('input.gsc-input').val();
				}

				function setupEventHandlers() {
					// Search input handler
					$searchContainer.on('keyup', 'input.gsc-input', function(e) {
						// if enter key pressed
						if(e.keyCode == 13 || e.which == 13) {
							setWindowHash();
						}
					});
					// Search button click handler
					$searchContainer.on('click', '.gsc-search-button', function() {
						setWindowHash();
					});
					// Autocomplete click handler
					$('body').on('click', '.gsc-completion-container span', function() {
						console.log('autocomplete');
					});
					// Clear search click handler
					$searchContainer.on('click', '.gsst_a', function() {
						$searchContainer.find('input.gsc-input').val('');
						setWindowHash();
					});
				}

				function searchInit() {
					$searchContainer = $('.search-container');
					setupEventHandlers();
				}

				$(searchInit);
			})();
		</script>
	</body>
</html>
