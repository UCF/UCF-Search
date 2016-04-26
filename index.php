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
				<div data-ng-controller="SearchController as searchResultsCtrl">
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
										data-ng-model="searchResultsCtrl.searchQuery">
									<input id="offset" type="hidden" value="0" data-offset-count="100">
									<input id="search-default" name="search-default" type="hidden" value="1">
									<button class="btn btn-link" type="submit">Search</button>
								</div>
							</fieldset>
						</div>
					</div>

					<div class="row" ng-cloak>
						<p class="col-md-9" data-ng-show="!searchResultsCtrl.searchQuery || searchResultsCtrl.searchQuery.length <= 2">
							Enter at least three charaters.
						</p>
					</div>

					<div class="row" ng-cloak>
						<div class="col-md-9" data-ng-show="searchResultsCtrl.searchQuery.length > 2">
							<article role="main">
								<div id="featured-results" class="search-results" data-ng-show="searchResultsCtrl.featuredResults.length">
									<h2><i class="icon-star"></i> Featured Results</h2>
									<div data-ng-repeat="featured in searchResultsCtrl.featuredResults">
										<a href="{{featured.link}}">
											<h3 class="ellipsis" data-ng-if="featured.title">{{featured.title}}</h3>
											<p class="link ellipsis">{{featured.link}}</p>
										</a>
									</div>
								</div>
								<div class="search-results" id="search-results">
									<h2 class="all-ucf-results-header">
										<i class="icon-globe"></i> All UCF Results
										<span data-ng-show="searchResultsCtrl.results">
											{{searchResultsCtrl.resultsFound}}&nbsp;<span class="search-query">&ldquo;{{searchResultsCtrl.searchQuery}}&rdquo;</span>
										</span>
									</h2>

									<div data-ng-if="searchResultsCtrl.searchError" ng-cloak>
										<i class="icon-warning-sign"></i> Error retrieving search data.
									</div>
									<p class="search-help" data-ng-hide="searchResultsCtrl.results.length || searchResultsCtrl.searchError">
										<span data-ng-hide="searchResultsCtrl.searchStatus == ''" ng-bind-html="searchResultsCtrl.searchStatus | outputHTML" ng-cloak></span>
										<span data-ng-show="searchResultsCtrl.spelling">
											May we suggest searching for
											<a href="#" class="suggestion" data-ng-click="searchResultsCtrl.suggestedSearch(searchResultsCtrl.spelling.correctedQuery)">
												&ldquo;{{searchResultsCtrl.spelling.correctedQuery}}&rdquo;
											</a>
										</span>
									</p>

									<div data-ng-repeat="result in searchResultsCtrl.results">
										<a href="{{result.link}}">
											<h3 class="ellipsis">{{result.title}}</h3>
											<p class="description ellipsis">
												{{result.snippet}}
											</p>
											<p class="link ellipsis">{{result.link}}</p>
										</a>
									</div>
								</div>
								<div class="pagination">
									<a data-ng-show="searchResultsCtrl.searchQueries.previousPage"
										data-ng-click="searchResultsCtrl.paginationClickHandler($event)"
										data-start="{{searchResultsCtrl.searchQueries.previousPage[0].startIndex}}">
										<i class="icon-chevron-left"></i> Previous Page
									</a>
									<a data-ng-show="searchResultsCtrl.searchQueries.nextPage"
										data-ng-click="searchResultsCtrl.paginationClickHandler($event)"
										data-start="{{searchResultsCtrl.searchQueries.nextPage[0].startIndex}}"
										class="pull-right">
										Next Page <i class="icon-chevron-right"></i>
									</a>
								</div>
							</article>
						</div>

						<div class="col-md-3" data-ng-show="searchResultsCtrl.searchQuery.length > 2">
							<article>
								<h2><i class="icon-user"></i> People Directory</h2>
								<div data-ng-if="searchResultsCtrl.peopleError" ng-cloak>
									<i class="icon-warning-sign"></i> Error retrieving people data.
								</div>
								<div class="people-search-results">
									<p data-ng-hide="searchResultsCtrl.peopleStatus == ''" ng-bind-html="searchResultsCtrl.peopleStatus | outputHTML" ng-cloak></p>
									<div class="person" data-ng-repeat="result in searchResultsCtrl.peopleResults.results as results">
										<h3 data-ng-if="result.first_name">{{result.first_name}} {{result.last_name}}</h3>
										<span data-ng-if="result.job_position">{{result.job_position}}<br></span>
										<a href="tel:{{result.phone | replaceAll:'-' }}" data-ng-if="result.phone">{{result.phone}}</a><br>
										<a href="mailto:{{result.email}}" data-ng-if="result.phone">{{result.email}}</a>
									</div>
									<a href="http://www.ucf.edu/phonebook/?phonebook-search-query={{searchResultsCtrl.searchQuery}}"
										data-ng-show="searchResultsCtrl.peopleResults.results"
										class="view-more">View more results &raquo;</a>
								</div>
								<h2><i class="icon-map-marker"></i> Locations</h2>
								<div class="search-results">
									<div data-ng-if="searchResultsCtrl.locationError" ng-cloak>
										<i class="icon-warning-sign"></i> Error retrieving location data.
									</div>
									<p data-ng-hide="searchResultsCtrl.locationStatus == ''" ng-bind-html="searchResultsCtrl.locationStatus | outputHTML" class="search-help" ng-cloak></p>
									<div data-ng-repeat="result in searchResultsCtrl.locationResults | limitTo: 3">
										<h3 data-ng-if="result.link" ng-bind-html="result.link | outputHTML"></h3>
									</div>
									<a href="http://map.ucf.edu/search/?q={{searchResultsCtrl.searchQuery}}"
										data-ng-show="searchResultsCtrl.locationResults.length > 3"
										class="view-more">View more results &raquo;</a>
								</div>
							</article>
						</div>
					</div>
				</div>
			</div>
			<?php include_once('footer.php'); ?>
		</div>
		<script src="https://code.jquery.com/jquery-2.2.3.min.js" integrity="sha256-a23g1Nt4dtEYOj7bR+vTu7+T8VP13humZFBJNIYoEJo=" crossorigin="anonymous"></script>
		<script src="https://ajax.googleapis.com/ajax/libs/angularjs/1.4.3/angular.min.js"></script>
		<script src="static/js/ucfsearch.min.js" type="text/javascript"></script>
	</body>
</html>
