<?php
/**
 * Tabs: server-rendered, enhanced with the Interactivity API.
 *
 * The first tab is open in the server HTML (no layout shift on load). The
 * Interactivity API then handles clicks and full keyboard support
 * (arrow keys, Home, End), following the WAI-ARIA tabs pattern.
 *
 * @package StudioBlocks
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Rendered tab panels.
 * @var WP_Block $block      Block instance.
 */

defined( 'ABSPATH' ) || exit;

$sb_titles = array();
foreach ( $block->inner_blocks as $sb_inner ) {
	$sb_titles[] = isset( $sb_inner->attributes['title'] ) && '' !== $sb_inner->attributes['title'] ? $sb_inner->attributes['title'] : __( 'Tab', 'studio-blocks' );
}
if ( empty( $sb_titles ) ) {
	return;
}

$sb_id      = wp_unique_id( 'sb-tabs-' );
$sb_variant = in_array( $attributes['variant'] ?? '', array( 'underline', 'pills' ), true ) ? $attributes['variant'] : 'underline';

// Server-side state so the first render already matches the client.
wp_interactivity_state(
	'studio-blocks/tabs',
	array(
		'isSelected' => static function () {
			$ctx = wp_interactivity_get_context();
			return isset( $ctx['active'], $ctx['index'] ) && $ctx['active'] === $ctx['index'];
		},
		'tabIndex'   => static function () {
			$ctx = wp_interactivity_get_context();
			return ( isset( $ctx['active'], $ctx['index'] ) && $ctx['active'] === $ctx['index'] ) ? 0 : -1;
		},
	)
);

// Give each panel its id, label and directives, in order.
$sb_panels = new WP_HTML_Tag_Processor( $content );
$sb_i      = 0;
while ( $sb_panels->next_tag( array( 'class_name' => 'sb-tabs__panel' ) ) ) {
	$sb_panels->set_attribute( 'id', $sb_id . '-panel-' . $sb_i );
	$sb_panels->set_attribute( 'aria-labelledby', $sb_id . '-tab-' . $sb_i );
	$sb_panels->set_attribute( 'data-wp-context', wp_json_encode( array( 'index' => $sb_i ) ) );
	$sb_panels->set_attribute( 'data-wp-bind--hidden', '!state.isSelected' );
	++$sb_i;
}

$sb_wrapper = get_block_wrapper_attributes(
	array(
		'class'               => 'sb-tabs is-variant-' . $sb_variant,
		'data-wp-interactive' => 'studio-blocks/tabs',
		'data-wp-context'     => wp_json_encode( array( 'active' => 0 ) ),
	)
);
?>
<div <?php echo $sb_wrapper; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Escaped by core. ?>>
	<div class="sb-tabs__list" role="tablist">
		<?php foreach ( $sb_titles as $sb_index => $sb_title ) : ?>
			<button
				type="button"
				role="tab"
				class="sb-tabs__tab"
				id="<?php echo esc_attr( $sb_id . '-tab-' . $sb_index ); ?>"
				aria-controls="<?php echo esc_attr( $sb_id . '-panel-' . $sb_index ); ?>"
				data-wp-context='<?php echo wp_json_encode( array( 'index' => $sb_index ) ); ?>'
				data-wp-bind--aria-selected="state.isSelected"
				data-wp-bind--tabindex="state.tabIndex"
				data-wp-on--click="actions.select"
				data-wp-on--keydown="actions.onKeydown"
			><?php echo esc_html( $sb_title ); ?></button>
		<?php endforeach; ?>
	</div>
	<?php echo $sb_panels->get_updated_html(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Rendered blocks. ?>
</div>
