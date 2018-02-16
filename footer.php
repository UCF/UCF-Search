<?php
	if ( basename( $_SERVER['SCRIPT_FILENAME'] ) == 'footer.php' ) die( 'No Direct Loads Allowed' );
?>
<?php
	$nav_items = get_footer_menu();
	$social_items = get_social_menu();
?>
<footer id="footer" class="container text-center text-muted small">
	<div id="footer-navwrap">
		<ul id="footer-menu" class="menu list-inline site-footer-menu text-center">
		<?php foreach( $nav_items->items as $nav_item ) : ?>
			<li><a href="<?php echo $nav_item->url; ?>" class="bg-primary-link text-muted"><?php echo $nav_item->title; ?></a></li>
		<?php endforeach; ?>
		</ul>
	</div>
	<?php echo display_social_menu( $social_items->items ); ?>
	<p id="subfooter" role="contentinfo" class="vcard">
		<span class="adr">
			<span class="street-address">4000 Central Florida Blvd. </span>
			<span class="locality">Orlando</span>,
			<span class="region">Florida</span>,
			<span class="postal-code">32816</span> |
			<span class="tel"><a href="tel:4078232000" class="bg-primary-link">407.823.2000</a></span>
		</span>
		<br>
		<a href="http://www.ucf.edu/feedback/" class="bg-primary-link">Comments and Feedback</a> | ©
		<a href="http://www.ucf.edu" class="print-noexpand fn org url bg-primary-link">
			<span class="organization-name">University of Central Florida</span>
		</a>
	</p>
</footer>
