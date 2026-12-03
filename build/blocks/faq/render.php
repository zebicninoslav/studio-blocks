<?php
/**
 * FAQ accordion: server-rendered, enhanced with the Interactivity API.
 *
 * @package StudioBlocks
 *
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$sb_items = array_values(
	array_filter(
		(array) ( $attributes['items'] ?? array() ),
		static function ( $item ) {
			return ! empty( $item['question'] );
		}
	)
);
if ( empty( $sb_items ) ) {
	return;
}

$sb_id       = wp_unique_id( 'sb-faq-' );
$sb_level    = max( 2, min( 6, (int) ( $attributes['headingLevel'] ?? 3 ) ) );
$sb_open     = ! empty( $attributes['firstOpen'] ) ? array( 0 ) : array();
$sb_multiple = ! empty( $attributes['allowMultiple'] );

$sb_allowed = array(
	'strong' => array(),
	'em'     => array(),
	'a'      => array(
		'href'   => true,
		'target' => true,
		'rel'    => true,
	),
	'br'     => array(),
);

if ( ! empty( $attributes['schema'] ) ) {
	studio_blocks_faq_schema(
		array_map(
			static function ( $item ) {
				return array(
					'q' => wp_strip_all_tags( $item['question'] ),
					'a' => wp_strip_all_tags( $item['answer'] ?? '' ),
				);
			},
			$sb_items
		)
	);
}

wp_interactivity_state(
	'studio-blocks/faq',
	array(
		'isOpen'   => static function () {
			$ctx = wp_interactivity_get_context();
			return in_array( $ctx['index'] ?? -1, $ctx['open'] ?? array(), true );
		},
		'isClosed' => static function () {
			$ctx = wp_interactivity_get_context();
			return ! in_array( $ctx['index'] ?? -1, $ctx['open'] ?? array(), true );
		},
	)
);

$sb_wrapper = get_block_wrapper_attributes(
	array(
		'class'               => 'sb-faq',
		'data-wp-interactive' => 'studio-blocks/faq',
		'data-wp-context'     => wp_json_encode(
			array(
				'open'     => $sb_open,
				'multiple' => $sb_multiple,
			)
		),
	)
);
?>
<div <?php echo $sb_wrapper; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Escaped by core. ?>>
	<?php foreach ( $sb_items as $sb_i => $sb_item ) : ?>
		<?php
		$sb_q_id = $sb_id . '-q-' . $sb_i;
		$sb_a_id = $sb_id . '-a-' . $sb_i;
		?>
		<div class="sb-faq__item" data-wp-context='<?php echo wp_json_encode( array( 'index' => $sb_i ) ); ?>' data-wp-class--is-open="state.isOpen">
			<h<?php echo (int) $sb_level; ?> class="sb-faq__heading">
				<button
					type="button"
					class="sb-faq__question"
					id="<?php echo esc_attr( $sb_q_id ); ?>"
					aria-controls="<?php echo esc_attr( $sb_a_id ); ?>"
					data-wp-bind--aria-expanded="state.isOpen"
					data-wp-on--click="actions.toggle"
				>
					<span><?php echo wp_kses( $sb_item['question'], $sb_allowed ); ?></span>
					<span class="sb-faq__icon" aria-hidden="true"></span>
				</button>
			</h<?php echo (int) $sb_level; ?>>
			<div
				class="sb-faq__answer"
				id="<?php echo esc_attr( $sb_a_id ); ?>"
				role="region"
				aria-labelledby="<?php echo esc_attr( $sb_q_id ); ?>"
				data-wp-bind--inert="state.isClosed"
			>
				<div class="sb-faq__answer-inner"><?php echo wpautop( wp_kses( $sb_item['answer'] ?? '', $sb_allowed ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Sanitised with wp_kses. ?></div>
			</div>
		</div>
	<?php endforeach; ?>
</div>
