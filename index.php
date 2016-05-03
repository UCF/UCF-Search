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
		<link rel="stylesheet" href="//cloud.typography.com/730568/757444/css/fonts.css" type="text/css" media="all">
		<link rel="stylesheet" id="font-awesome-min-css" href="//wwwdev.smca.ucf.edu/wp-content/themes/Main-Site-Theme/static/fonts/font-awesome/css/font-awesome.min.css" type="text/css" media="all">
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
				SEARCH_SERVICE_RESULT_LIMIT: <?php echo SEARCH_SERVICE_RESULT_LIMIT; ?>
			};
		</script>
	</head>
	<body>
		<div class="container">
			<?php include_once('header.php'); ?>
			<div class="page-content" ng-app="SearchUCFApp">
				<div ng-controller="SearchController as searchCtl">
					<div class="row">
						<div class="col-md-12" id="page_title">
							<h1 class="col-md-9">Search UCF</h1>
						</div>
					</div>

					<div class="row">
						<div class="col-md-9">
							<search-form></search-form>
						</div>
					</div>

					<div class="row" ng-cloak ng-show="searchCtl.searchQuery.length > 2">
						<div class="col-md-9">
							<featured-results></featured-results>
							<article role="main">
								<search-results></search-results>
								<pagination></pagination>
							</article>
						</div>
						<div class="col-md-3" ng-cloak ng-show="searchCtl.searchQuery.length > 2">
							<article>
								<directory-results></directory-results>
								<location-results></location-results>
							</article>
						</div>
					</div>
				</div>
			</div>
			<?php include_once('footer.php'); ?>
		</div>
		<script src="https://code.jquery.com/jquery-2.2.3.min.js" integrity="sha256-a23g1Nt4dtEYOj7bR+vTu7+T8VP13humZFBJNIYoEJo=" crossorigin="anonymous"></script>
		<script src="https://ajax.googleapis.com/ajax/libs/angularjs/1.4.10/angular.min.js"></script>
		<script src="static/js/ng-map.min.js" type="text/javascript"></script>
		<script src="http://maps.google.com/maps/api/js" type="text/javascript"></script>
		<script src="static/js/ucfsearch.min.js" type="text/javascript"></script>
	</body>
</html>
