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
						<div class="col-md-7">
							<fieldset class="search-form" role="search">
								<legend class="sr-only">Search</legend>
								<div class="search-form-inner">
									<label for="search-query" class="sr-only">Search UCF</label>
									<input id="search-query" type="text" autocomplete="off" data-provide="typeahead"
										name="search-query" class="span9 search-field" placeholder="Search UCF"
										ng-model-options="{ debounce: 300 }"
										ng-model="searchCtl.searchQuery">
									<input id="offset" type="hidden" value="0" data-offset-count="100">
									<input id="search-default" name="search-default" type="hidden" value="1">
									<button class="btn btn-link" type="submit">Search</button>
								</div>
							</fieldset>
						</div>
					</div>

					<div class="row" ng-cloak>
						<div class="col-md-7">
							<p ng-show="!searchCtl.searchQuery || searchCtl.searchQuery.length < 3">
								Enter at least three charaters.
							</p>
						</div>
					</div>
					<div class="row" ng-cloak ng-show="searchCtl.searchQuery.length > 2">
						<div class="col-md-7">
							<aside role="featured" ng-show="searchCtl.featuredResults">
								<div class="featured-results" id="featured-results">
									<h2><i class="icon-star"></i> Featured Results</h2>
									<div ng-repeat="result in searchCtl.featuredResults">
										<a href="{{result.link}}">
											<h3>{{result.title}}</h3>
											<p class="link">{{result.link}}</p>
										</a>
									</div>
								</div>
							</aside>
							<article role="main">
								<div class="search-results" id="search-results">
									<h2 class="all-ucf-results-header">
										<i class="icon-globe"></i> All UCF Results
										<span ng-show="searchCtl.searchResults" class="results-found">
											{{searchCtl.startIndex}} - {{searchCtl.endIndex}} of {{searchCtl.resultCount}} results for&nbsp;<span class="search-query">&ldquo;{{searchCtl.searchQuery}}&rdquo;</span>
										</span>
									</h2>
									<div ng-hide="searchCtl.resultCount" class="loading"><i class="fa fa-spinner fa-spin fa-fw"></i> Loading UCF Search Results</div>
									<div ng-show="searchCtl.resultCount == 0" class="no-results">
										No results found for &ldquo;{{searchCtl.searchQuery}}&rdquo;
									</div>
									<div class="alert alert-danger" ng-show="searchCtl.searchError">
										<p>There was an error retrieving search results.</p>
									</div>
									<div ng-repeat="result in searchCtl.searchResults">
										<div class="row">
											<div class="col-md-12">
												<a ng-href="{{result.link}}">
													<h3 class="ellipsis">{{result.title}}</h3>
													<p class="description ellipsis">
														{{result.snippet}}
													</p>
													<p class="link ellipsis">{{result.link}}</p>
												</a>
											</div>
										</div>
									</div>
								</div>
							</article>
						</div>
						<div class="col-md-3" ng-cloak ng-show="searchCtl.searchQuery.length > 2">
							<article>
								<h2><i class="icon-user"></i> People Directory</h2>
								<div ng-hide="searchCtl.directoryResultCount || searchCtl.directoryResultCount == 0" class="loading">
									<i class="fa fa-spinner fa-spin fa-fw"></i> Loading Results
								</div>
								<div ng-show="searchCtl.directoryResultCount == 0" class="no-results">
									No results found for &ldquo;{{searchCtl.searchQuery}}&rdquo;
								</div>
								<div class="directory-results" id="directory-results">
									<div class="person" ng-repeat="result in searchCtl.directoryResults" ng-show="$index < 5">
										<h3>{{result.name}}</h3>
										<p class="position">{{result.job_position}}</p>
										<a href="tel:{{result.phone}}" ng-show="result.phone"><i class="fa fa-phone"></i> {{result.phone}}</a>
										<a href="mailto:{{result.email}}" ng-show="result.email"><i class="fa fa-envelope"></i> {{result.email}}</a>
									</div>
									<a href="http://www.ucf.edu/phonebook/?phonebook-search-query={{searchCtl.searchQuery}}" ng-show="searchCtl.directoryResults.length > 5"
										class="view-more external" target="_blank">View more results <i class="icon-chevron-right"></i></a>
								</div>
								<h2><i class="icon-map-marker"></i> Locations</h2>
								<div ng-hide="searchCtl.locationResultCount || searchCtl.locationResultCount == 0" class="loading"><i class="fa fa-spinner fa-spin fa-fw"></i> Loading Results</div>
								<div ng-show="searchCtl.locationResultCount == 0" class="no-results">
									No results found for &ldquo;{{searchCtl.searchQuery}}&rdquo;
								</div>
								<div class="location-results" id="location-results">
									<div ng-repeat="result in searchCtl.locationResults">
										<h3 ng-if="result.link" ng-bind-html="result.link | asHtml" class="ng-binding ng-scope"></h3>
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
