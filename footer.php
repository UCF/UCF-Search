<?php 
	if ( basename( $_SERVER['SCRIPT_FILENAME'] ) == 'footer.php' ) die( 'No Direct Loads Allowed' );
?>
<?php
	$nav_items = get_footer_menu();
	$social_items = get_social_menu();
?>
<footer id="footer">
	<div id="footer-navwrap">
		<ul id="footer-menu" class="list-inline site-footer-menu">
		<?php foreach( $nav_items->items as $nav_item ) : ?>
			<li><a href="<?php echo $nav_item->url; ?>"><?php echo $nav_item->title; ?></a></li>
		<?php endforeach; ?>
		</ul>
	</div>
	<div id="social-menu-wrap" class="menu-social-links-container">
		<ul id="social-menu" class="list-unstyled list-inline text-center screen-only">
		<?php foreach( $social_items->items as $nav_item ) : ?>
			<li><a href="<?php echo $nav_item->url; ?>"><?php echo $nav_item->title; ?></a></li>
		<?php endforeach; ?>	
		</ul>	
	</div>
	<p id="subfooter" role="contentinfo" class="vcard">
		<span class="adr">
			<span class="street-address">4000 Central Florida Blvd. </span>
			<span class="locality">Orlando</span>,
			<span class="region">Florida</span>,
			<span class="postal-code">32816</span> |
			<span class="tel"><a href="tel:4078232000">407.823.2000</a></span>
		</span>
		<br>
		<a href="http://www.ucf.edu/feedback/">Comments and Feedback</a> | ©
		<a href="http://www.ucf.edu" class="print-noexpand fn org url">
			<span class="organization-name">University of Central Florida</span>
		</a>
	</p>
</footer>
