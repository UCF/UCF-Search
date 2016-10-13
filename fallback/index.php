<?php
include_once('../config.php');
include_once('../functions.php');

if ( $_GET['q'] ) {
	$results = get_fallback_google_results();
	$currentPage = ceil( $results->queries->request[0]->startIndex / 10 );
	$resultCount = $results->searchInformation->totalResults;
	$items = $results->items;
	$spelling = is_set( $results->spelling ) ? $results->spelling : null;
	$pageCount = floor( $resultCount / 10 );
	$featuredResults = isset( $results->promotions ) ? $results->promotions : null;
	$searchQuery = $_GET['q'];
}

?>
<!DOCTYPE html>
<html lang="en-us">
	<head>
		<meta charset="utf-8">
		<meta http-equiv="X-UA-Compatible" content="IE=edge">
		<meta name="viewport" content="width=device-width, initial-scale=1">
		<base href="//<?php echo $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI']; ?>">
		<title>UCF Search</title>
		<?php echo TYPOGRAPHY_LINK; ?>
		<link href="../static/css/style.min.css" rel="stylesheet" />
		<!--[if lt IE 9]>
		<link href="../static/css/ie.min.css" rel="stylesheet" />
		<![endif]-->
		<script type="text/javascript" id="ucfhb-script" src="//universityheader.ucf.edu/bar/js/university-header.js?use-1200-breakpoint=1"></script>
	</head>
	<body>
		<?php include_once('../header.php'); ?>
		<div class="page-content">
			<div>
				<div class="search-container">
					<div class="container">
						<div class="row">
							<div class="col-md-3">
								<h1>Search UCF</h1>
							</div>
							<div class="col-md-9">
								<form id="search-form" action=".">
									<fieldset class="search-form" role="search">
										<legend class="sr-only">Search</legend>
										<div class="search-form-inner">
											<label for="search-query" class="sr-only">Search UCF</label>
											<input id="search-query" type="text" autocomplete="off" name="q" class="col-md-9 search-field">
											<button class="btn btn-link" type="submit">Search</button>
										</div>
									</fieldset>
								</form>
							</div>
						</div>
					</div>
				</div>
				<?php if ( $results ) : ?>
				<div class="container results-container">
					<div class="row">
						<div class="col-md-8">
							<article role="main">
								<div class="search-results" id="search-results">
									<h2 class="all-ucf-results-header">
										<i class="icon-globe"></i>Results
										<span class="results-found">
											<?php echo $startIndex; ?> - <?php echo $endIndex; ?> of <?php echo $resultCount; ?> results for&nbsp;
											<span class="search-query">&ldquo;<?php echo $searchQuery; ?>&rdquo;</span>
										</span>
									</h2>
									<?php if ( $spelling ) : ?>
									<p class="search-help">
										May we suggest searching for
										<a href="?q=<?php echo $spelling->correctedQuery; ?>" class="suggestion">
											&ldquo;<?php echo $spelling->correctedQuery; ?>&rdquo;
										</a>
									</p>
									<?php endif; ?>
									<?php if ( $featuredResults ) : ?>
									<div class="featured-results" id="featured-results">
										<h2 class="featured">Best Match</h2>
										<?php foreach( $featuredResults as $result ) : ?>
										<div>
											<a href="<?php echo $result->link; ?>" class="featured-link">
												<h3><?php echo $result->title; ?></h3>
												<p class="link"><?php echo $result->link; ?></p>
											</a>
										</div>
										<?php endforeach; ?>
									</div>
									<?php endif; ?>
									<div>
										<?php foreach ( $items as $item ) : ?>
										<div class="row">
											<div class="col-md-12">
												<a href="<?php echo $item->link; ?>">
													<h3 class="ellipsis"><?php echo $item->title; ?></h3>
													<p class="description ellipsis">
														<?php echo $item->snippet; ?>
													</p>
													<p class="link ellipsis"><?php $item->link; ?></p>
												</a>
											</div>
										</div>
										<?php endforeach; ?>
									</div>
								</div>
								<div id="pagination">
									<div class="btn-group" role="tablist" aria-label="pagination">
										<?php if ( $results->pagination['prevPage'] ) : ?>
										<a href="<?php echo $results->pagination['prevPage']; ?>" class="btn btn-default"><i class="fa fa-chevron-left"></i> Previous</a>
										<?php endif; ?>
										<?php foreach( $results->pagination['pages'] as $i => $page ) : ?>
										<a href="<?php echo $page; ?>" class="btn btn-default<?php echo $currentPage == $i ? ' active' : ''; ?>"><?php echo $i; ?></a>
										<?php endforeach; ?>
										<?php if ( $results->pagination['nextPage'] ) : ?>
										<a href="<?php echo $results->pagination['nextPage']; ?>" class="btn btn-default">Next <i class="fa fa-chevron-right"></i> </a>
										<?php endif; ?>
									</div>
								</div>
							</article>
						</div>
					</div>
				</div>
				<?php endif; ?>
			</div>
		</div>
		<?php include_once('../footer.php'); ?>
		<script src="https://code.jquery.com/jquery-2.2.4.min.js" integrity="sha256-BbhdlvQf/xTY9gja0Dq3HiwQF8LaCRTXxZKRutelT44=" crossorigin="anonymous"></script>
		<script src="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.6/js/bootstrap.min.js" integrity="sha384-0mSbJDEHialfmuBBQP6A4Qrprq5OVfW37PRR3j5ELqxss1yVqOtnepnHVP9aJ7xS" crossorigin="anonymous"></script>
	</body>
</html>
