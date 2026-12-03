<?php
/**
 * Stats counter. Final numbers are in the HTML (SEO, no-JS, reduced motion);
 * the Interactivity API animates them from zero when they scroll into view.
 *
 * @package StudioBlocks
 *
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$sb_items = (array) ( $attributes['items'] ?? array() );
if ( empty( $sb_items ) ) {
	return;
}

$sb_wrapper = get_block_wrapper_attributes(
	array(
		'class'               => 'sb-counter',
		'style'               => '--sb-cols:' . count( $sb_items ),
		'data-wp-interactive' => 'studio-blocks/counter',
		'data-wp-context'     => wp_json_encode( array( 'duration' => max( 300, (int) ( $attributes['duration'] ?? 1600 ) ) ) ),
	)
);
?>
<div <?php echo $sb_wrapper; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Escaped by core. ?>>
	<?php foreach ( $sb_items as $sb_item ) : ?>
		<?php
		$sb_value    = (float) ( $sb_item['value'] ?? 0 );
		$sb_decimals = ( floor( $sb_value ) === $sb_value ) ? 0 : min( 3, strlen( substr( strrchr( (string) $sb_value, '.' ), 1 ) ) );
		?>
		<div class="sb-counter__item">
			<span class="sb-counter__number">
				<?php echo esc_html( $sb_item['prefix'] ?? '' ); ?><span
					class="sb-counter__value"
					data-wp-context='<?php echo esc_attr( wp_json_encode( array( 'target' => $sb_value, 'decimals' => $sb_decimals ) ) ); ?>'
					data-wp-init="callbacks.observe"
				><?php echo esc_html( number_format_i18n( $sb_value, $sb_decimals ) ); ?></span><?php echo esc_html( $sb_item['suffix'] ?? '' ); ?>
			</span>
			<span class="sb-counter__label"><?php echo esc_html( wp_strip_all_tags( $sb_item['label'] ?? '' ) ); ?></span>
		</div>
	<?php endforeach; ?>
</div>
