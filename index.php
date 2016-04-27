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
				GSS_KEY: '<?php echo GSS_ID; ?>',
				GOOGLE_API_KEY: '<?php echo GOOGLE_API_KEY; ?>'
			};
		</script>
	</head>
	<body>
		<div class="container">
			<?php include_once('header.php'); ?>
			<div class="page-content" data-ng-app="SearchUCFApp">
				<div data-ng-controller="SearchController as searchCtl">
					<div class="row">
						<div class="col-md-12" id="page_title">
							<h1 class="col-md-9">Search UCF</h1>
						</div>
					</div>

					<div class="row">
						<div class="col-md-9">
							<fieldset class="search-form" role="search">
								<legend class="sr-only">Search</legend>
								<div class="search-form-inner">
									<label for="search-query" class="sr-only">Search UCF</label>
									<input id="search-query" type="text" autocomplete="off" data-provide="typeahead"
										name="search-query" class="span9 search-field" placeholder="Search UCF"
										data-ng-model-options="{ debounce: 300 }"
										data-ng-model="searchCtl.searchQuery">
									<input id="offset" type="hidden" value="0" data-offset-count="100">
									<input id="search-default" name="search-default" type="hidden" value="1">
									<button class="btn btn-link" type="submit">Search</button>
								</div>
							</fieldset>
						</div>
					</div>

					<div class="row" ng-cloak>
						<p class="col-md-9" data-ng-show="!searchCtl.searchQuery || searchCtl.searchQuery.length <= 2">
							Enter at least three charaters.
						</p>
					</div>
					<div class="row" ng-cloak>
						<div class="col-md-7">
							<article role="main">
								<div class="search-results" id="search-results">
									<h2 class="all-ucf-results-header">
										<i class="icon-globe"></i> All UCF Results
										<span data-ng-show="searchCtl.searchResults">
											10 of 34,700 results for &nbsp;<span class="search-query">&ldquo;{{searchCtl.searchQuery}}&rdquo;</span>
										</span>
									</h2>
									<div data-ng-if="searchCtl.searchResults == 0">
										<h3>No results found for {{searchCtl.searchQuery}}</h3>
									</div>
									<div data-ng-repeat="result in searchCtl.searchResults">
										<a href="{{result.link}}">
											<h3 class="ellipsis">{{result.title}}</h3>
											<p class="description ellipsis">
												{{result.snippet}}
											</p>
											<p class="link ellipsis">{{result.link}}</p>
										</a>
									</div>
								</div>
							</article>
						</div>
						<div class="col-md-3">
							<article>
								<h2><i class="icon-user"></i> People Directory</h2>
								<div class="directory-search-results">
									<div class="person" data-ng-repeat="result in searchCtl.directoryResults">
										<h3>{{result.name}}</h3>
										<span>{{result.job_position}}</span>
										<a href="{{result.phone}}">{{result.phone}}</a>
										<a href="{{result.email}}">{{result.email}}</a>
									</div>
								</div>
								<h2><i class="icon-map-marker"></i> Locations</h2>
								<div class="search-results">
									<div data-ng-repeat="result in searchCtl.locationResults">
										<h3 data-ng-if="result.link" ng-bind-html="result.link | asHtml" class="ng-binding ng-scope"></h3>
									</div>
								</div>
							</article>
						</div>
					</div>
				</div>
			</div>
			<?php include_once('footer.php'); ?>
		</div>
		<script src="https://code.jquery.com/jquery-2.2.3.min.js" integrity="sha256-a23g1Nt4dtEYOj7bR+vTu7+T8VP13humZFBJNIYoEJo=" crossorigin="anonymous"></script>
		<script src="https://ajax.googleapis.com/ajax/libs/angularjs/1.4.10/angular.min.js"></script>
		<script src="static/js/ucfsearch.min.js" type="text/javascript"></script>
	</body>
</html>
