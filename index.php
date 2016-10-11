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
		<script>

		window.onload = function() {
			if (isIE7or8()) {
				var fbc = document.getElementById('fallback-content'),
				fbca = document.getElementById('fallback-anchor');

				var q = getQueryParam('q');

				fbca.href = 'https://www.google.com/search?hl=en&as_q=' + q + '&as_epq=&as_oq=&as_eq=&as_nlo=&as_nhi=&lr=&cr=&as_qdr=all&as_sitesearch=ucf.edu&as_occt=any&safe=images&as_filetype=&as_rights='
				fbc.className = '';
			}
		}

		function isIE7or8() {
            return angular.module === 'undefined' ? true : false;
        }

        function getQueryParam(key: string) : string {
            var result = '';

            var params = location.search.substr(1).split('&');

            for (var i = 0; i < params.length; i++) {
                var param = params[i].split('=');
                if (param[0] === key) {
                    return decodeURIComponent(param[1]);
                }
            }

            return result;
        }
		</script>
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
	</head>
	<body>
		<?php include_once('header.php'); ?>
		<div class="page-content" ng-app="SearchUCFApp">
			<div id="fallback-content" class="hidden">
				<div class="container">
					<p>
						Sorry, something has gone wrong with your search. Click <a id="fallback-anchor" href="">here</a> to try searching www.ucf.edu using Google.com.
					</p>
				</div>
			</div>
			<div ng-controller="MainController as mainCtl">
				<div class="search-container">
					<div class="container">
						<div class="row">
							<div class="col-md-3">
								<h1>Search UCF</h1>
							</div>
							<div class="col-md-9">
								<search-form></search-form>
							</div>
						</div>
					</div>
				</div>
				<div class="container results-container">
					<div class="row" ng-cloak ng-show="mainCtl.searchQuery.length > 2">
						<div class="col-md-8">
							<article role="main">
								<search-results></search-results>
								<pagination></pagination>
							</article>
						</div>
						<div class="col-md-3 col-md-offset-1" ng-cloak ng-show="mainCtl.searchQuery.length > 2">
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
		<script src="https://code.jquery.com/jquery-2.2.4.min.js" integrity="sha256-BbhdlvQf/xTY9gja0Dq3HiwQF8LaCRTXxZKRutelT44=" crossorigin="anonymous"></script>
		<script src="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.6/js/bootstrap.min.js" integrity="sha384-0mSbJDEHialfmuBBQP6A4Qrprq5OVfW37PRR3j5ELqxss1yVqOtnepnHVP9aJ7xS" crossorigin="anonymous"></script>
		<script src="https://ajax.googleapis.com/ajax/libs/angularjs/1.4.10/angular.min.js"></script>
		<script src="static/js/ng-map.min.js" type="text/javascript"></script>
		<script src="https://maps.google.com/maps/api/js" type="text/javascript"></script>
		<script src="static/js/ucfsearch.min.js" type="text/javascript"></script>
	</body>
</html>
