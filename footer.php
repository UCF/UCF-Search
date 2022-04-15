<?php
	if ( basename( $_SERVER['SCRIPT_FILENAME'] ) == 'footer.php' ) die( 'No Direct Loads Allowed' );
	$nav_items = get_footer_menu();
	$social_items = get_social_menu();
?>
<footer class="ucf-footer mt-auto">
	<a class="ucf-footer-title" href="https://www.ucf.edu/">University of Central Florida</a>

	<?php if ( $social_items ) : ?>
	<ul class="ucf-footer-social">
		<?php foreach( $social_items->items as $social_item ) : ?>
		<li class="ucf-footer-social-item">
			<a class="ucf-footer-social-link" href="<?php echo $social_item->url; ?>" target="<?php echo $social_item->target; ?>" aria-label="<?php echo $social_item->title; ?>"></a>
		</li>
		<?php endforeach; ?>
	</ul>
	<?php
	else :
		error_log('Error: Failed to retrieve social items for UCF Search Footer. ' . __FILE__, 0);
	endif;
	?>

	<?php if ( $nav_items ) : ?>
	<ul class="ucf-footer-nav">
		<?php foreach( $nav_items->items as $nav_item ) : ?>
		<li class="ucf-footer-nav-item">
			<a href="<?php echo $nav_item->url; ?>" class="ucf-footer-nav-link"><?php echo $nav_item->title; ?></a>
		</li>
		<?php endforeach; ?>
	</ul>
	<?php
	else :
		error_log('Error: Failed to retrieve nav items for UCF Search Footer. ' . __FILE__, 0);
	endif;
	?>

	<p class="ucf-footer-address">
		4000 Central Florida Blvd. Orlando, Florida, 32816 | <a rel="nofollow" href="tel:4078232000">407.823.2000</a>
		<br>
		&copy; <a href="https://www.ucf.edu/">University of Central Florida</a>
	</p>
</footer>
