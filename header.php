<?php
	if ( basename( $_SERVER['SCRIPT_FILENAME'] ) == 'header.php' ) die( 'No Direct Loads Allowed' );
	$nav_items = get_header_menu();
?>
<header id="header">
	<nav id="header-nav-wrap" role="navigation" class="screen-only hidden-xs">
		<ul id="header-menu" class="menu list-unstyled list-inline horizontal">
		<?php foreach( $nav_items->items as $nav_item ) : ?>
			<li class="menu-item">
				<strong>
					<a href="<?php echo $nav_item->url; ?>">
						<?php echo $nav_item->title; ?>
					</a>
				</strong>
			</li>
		<?php endforeach; ?>	
		</ul>	
	</nav>
	<div class="container">
		<nav id="site-nav-xs" class="hidden-sm hidden-md hidden-lg navbar navbar-inverse">
			<div class="navbar-header">
				<button type="button" class="navbar-toggle collapsed" data-toggle="collapse" data-target="#header-menu-xs-collapse" aria-expanded="false">
					<span class="sr-only">Toggle navigation</span>
					<span class="icon-bar"></span>
					<span class="icon-bar"></span>
					<span class="icon-bar"></span>
				</button>
				<span class="navbar-title">Navigation</span>
			</div>
			<div class="collapse navbar-collapse" id="header-menu-xs-collapse">
				<ul id="header-menu-xs" class="menu nav navbar-nav">
				<?php foreach( $nav_items->items as $nav_item ) : ?>
					<li><a href="<?php echo $nav_item->url; ?>"><?php echo $nav_item->title; ?></a></li>
				<?php endforeach; ?>
				</ul>
			</div>
		</nav>
	</div>
</header>
