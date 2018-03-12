<?php
	if ( basename( $_SERVER['SCRIPT_FILENAME'] ) == 'header.php' ) die( 'No Direct Loads Allowed' );
	$nav_items = get_header_menu();
?>
<header class="site-header">
	<div class="d-flex flex-column">
		<nav class="navbar navbar-toggleable-md navbar-custom navbar-light py-2 py-lg-4" role="navigation">
			<div class="container px-4">
				<button class="navbar-toggler ml-auto mr-0 collapsed" type="button" data-toggle="collapse" data-target="#header-menu" aria-controls="header-menu"
					aria-expanded="false" aria-label="Toggle navigation">
					<span class="navbar-toggler-text">Navigation</span>
					<span class="navbar-toggler-icon"></span>
				</button>
				<div id="header-menu" class="collapse navbar-collapse">
					<ul id="menu-header-menu" class="nav navbar-nav nav-fill">
						<?php if ($nav_items != null) : ?>
							<?php foreach( $nav_items->items as $nav_item ) : ?>
								<li class="nav-item">
									<a href="<?php echo $nav_item->url; ?>" class="nav-link"><?php echo $nav_item->title; ?></a>
								</li>
							<?php endforeach; ?>
						<?php else :
							error_log('Error: Failed to retrieve nav items for UCF Search Header. ' . __FILE__, 0);
						endif; ?>
					</ul>
				</div>
			</div>
		</nav>
	</div>
</header>
