<?php
/**
 * Demo page for the WordPress Playground live demo. Not loaded by the plugin.
 *
 * @package StudioBlocks
 */

require_once '/wordpress/wp-load.php';

$studio_blocks_demo = <<<'HTML'
<!-- wp:group {"style":{"spacing":{"padding":{"top":"var:preset|spacing|60","bottom":"var:preset|spacing|60"}}},"layout":{"type":"constrained","contentSize":"1080px"}} -->
<div class="wp-block-group" style="padding-top:var(--wp--preset--spacing--60);padding-bottom:var(--wp--preset--spacing--60)">
<!-- wp:paragraph {"className":"is-style-drina-eyebrow"} -->
<p class="is-style-drina-eyebrow">Studio Blocks · live demo</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":1} -->
<h1 class="wp-block-heading">Interactive blocks, built the WordPress way.</h1>
<!-- /wp:heading -->
<!-- wp:paragraph {"fontSize":"large"} -->
<p class="has-large-font-size">Every block below is server-rendered and powered by the Interactivity API. Log in (admin / password) and edit this page to try the editor experience.</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">Tabs</h2>
<!-- /wp:heading -->
<!-- wp:studio-blocks/tabs {"variant":"pills"} -->
<!-- wp:studio-blocks/tab {"title":"Design"} -->
<!-- wp:paragraph -->
<p>Pixel-perfect block themes built from your design files, fully editable in the Site Editor.</p>
<!-- /wp:paragraph -->
<!-- /wp:studio-blocks/tab -->
<!-- wp:studio-blocks/tab {"title":"Develop"} -->
<!-- wp:paragraph -->
<p>Custom blocks and plugins written in React and PHP, tested and documented.</p>
<!-- /wp:paragraph -->
<!-- /wp:studio-blocks/tab -->
<!-- wp:studio-blocks/tab {"title":"Launch"} -->
<!-- wp:paragraph -->
<p>Speed checks, an accessibility review and a calm, well-planned go-live.</p>
<!-- /wp:paragraph -->
<!-- /wp:studio-blocks/tab -->
<!-- /wp:studio-blocks/tabs -->

<!-- wp:heading -->
<h2 class="wp-block-heading">Stats counter</h2>
<!-- /wp:heading -->
<!-- wp:studio-blocks/counter /-->

<!-- wp:heading -->
<h2 class="wp-block-heading">Pricing table</h2>
<!-- /wp:heading -->
<!-- wp:studio-blocks/pricing /-->

<!-- wp:heading -->
<h2 class="wp-block-heading">FAQ with schema</h2>
<!-- /wp:heading -->
<!-- wp:studio-blocks/faq /-->
</div>
<!-- /wp:group -->
HTML;

$studio_blocks_page = wp_insert_post(
	array(
		'post_title'   => 'Studio Blocks demo',
		'post_name'    => 'studio-blocks-demo',
		'post_type'    => 'page',
		'post_status'  => 'publish',
		'post_content' => $studio_blocks_demo,
	)
);

if ( $studio_blocks_page && ! is_wp_error( $studio_blocks_page ) ) {
	update_post_meta( $studio_blocks_page, '_wp_page_template', 'page-no-title' );
}
update_option( 'blogname', 'Studio Blocks' );

// Pretty permalinks so the demo opens at /studio-blocks-demo/.
update_option( 'permalink_structure', '/%postname%/' );
flush_rewrite_rules();
