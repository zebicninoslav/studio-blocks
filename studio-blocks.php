<?php
/**
 * Plugin Name:       Studio Blocks
 * Plugin URI:        https://github.com/zebicninoslav/studio-blocks
 * Description:       Interactive, accessible blocks for the block editor: Tabs, FAQ with schema, Pricing table with a billing toggle and animated Counters. Server-rendered and powered by the Interactivity API.
 * Version:           1.0.0
 * Requires at least: 6.6
 * Requires PHP:      7.4
 * Author:            Ninoslav Zebic
 * Author URI:        https://zebicninoslav.github.io/
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       studio-blocks
 *
 * @package StudioBlocks
 */

defined( 'ABSPATH' ) || exit;

define( 'STUDIO_BLOCKS_VERSION', '1.0.0' );

/**
 * Register every block found in build/blocks.
 */
function studio_blocks_register() {
	$dirs = glob( __DIR__ . '/build/blocks/*', GLOB_ONLYDIR );
	foreach ( (array) $dirs as $dir ) {
		register_block_type( $dir );
	}
}
add_action( 'init', 'studio_blocks_register' );

/**
 * A "Studio Blocks" category in the inserter.
 *
 * @param array $categories Block categories.
 * @return array
 */
function studio_blocks_category( $categories ) {
	array_unshift(
		$categories,
		array(
			'slug'  => 'studio-blocks',
			'title' => __( 'Studio Blocks', 'studio-blocks' ),
			'icon'  => null,
		)
	);
	return $categories;
}
add_filter( 'block_categories_all', 'studio_blocks_category' );

/**
 * Collect FAQ entries during rendering and print one FAQPage schema in the footer.
 *
 * @param array|null $items Items to add: array of array( 'q' => string, 'a' => string ).
 * @return array All collected items.
 */
function studio_blocks_faq_schema( $items = null ) {
	static $collected = array();
	if ( is_array( $items ) ) {
		$collected = array_merge( $collected, $items );
	}
	return $collected;
}

/**
 * Output FAQPage JSON-LD once, if any FAQ block asked for it.
 */
function studio_blocks_print_faq_schema() {
	$items = studio_blocks_faq_schema();
	if ( empty( $items ) ) {
		return;
	}
	$schema = array(
		'@context'   => 'https://schema.org',
		'@type'      => 'FAQPage',
		'mainEntity' => array_map(
			static function ( $item ) {
				return array(
					'@type'          => 'Question',
					'name'           => $item['q'],
					'acceptedAnswer' => array(
						'@type' => 'Answer',
						'text'  => $item['a'],
					),
				);
			},
			$items
		),
	);
	echo '<script type="application/ld+json">' . wp_json_encode( $schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . '</script>' . "\n";
}
add_action( 'wp_footer', 'studio_blocks_print_faq_schema' );
