<?php
/**
 * Pricing table with a monthly / yearly switch (Interactivity API).
 *
 * Prices are printed by the server for the default billing period, so the
 * table is complete and indexable before any JavaScript runs.
 *
 * @package StudioBlocks
 *
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$sb_plans = (array) ( $attributes['plans'] ?? array() );
if ( empty( $sb_plans ) ) {
	return;
}

$sb_currency = (string) ( $attributes['currency'] ?? '€' );
$sb_yearly   = ! empty( $attributes['startYearly'] );

$sb_format = static function ( $amount ) use ( $sb_currency ) {
	$amount   = (float) $amount;
	$decimals = ( floor( $amount ) === $amount ) ? 0 : 2;
	return $sb_currency . number_format_i18n( $amount, $decimals );
};

wp_interactivity_state(
	'studio-blocks/pricing',
	array(
		'price'       => static function () {
			$ctx = wp_interactivity_get_context();
			return ! empty( $ctx['yearly'] ) ? ( $ctx['yearlyText'] ?? '' ) : ( $ctx['monthlyText'] ?? '' );
		},
		'period'      => static function () {
			$ctx = wp_interactivity_get_context();
			return ! empty( $ctx['yearly'] ) ? ( $ctx['perYear'] ?? '' ) : ( $ctx['perMonth'] ?? '' );
		},
		'isYearly'    => static function () {
			$ctx = wp_interactivity_get_context();
			return ! empty( $ctx['yearly'] );
		},
		'isMonthly'   => static function () {
			$ctx = wp_interactivity_get_context();
			return empty( $ctx['yearly'] );
		},
		'ariaChecked' => static function () {
			$ctx = wp_interactivity_get_context();
			return ! empty( $ctx['yearly'] ) ? 'true' : 'false';
		},
	)
);

$sb_wrapper = get_block_wrapper_attributes(
	array(
		'class'               => 'sb-pricing',
		'data-wp-interactive' => 'studio-blocks/pricing',
		'data-wp-context'     => wp_json_encode(
			array(
				'yearly'   => $sb_yearly,
				'perMonth' => (string) ( $attributes['perMonth'] ?? '' ),
				'perYear'  => (string) ( $attributes['perYear'] ?? '' ),
			)
		),
	)
);
$sb_label_id = wp_unique_id( 'sb-pricing-label-' );
?>
<div <?php echo $sb_wrapper; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Escaped by core. ?>>
	<div class="sb-pricing__toggle">
		<span id="<?php echo esc_attr( $sb_label_id ); ?>-m" data-wp-class--is-active="state.isMonthly"><?php echo esc_html( $attributes['monthlyLabel'] ?? '' ); ?></span>
		<button
			type="button"
			class="sb-pricing__switch"
			role="switch"
			aria-labelledby="<?php echo esc_attr( $sb_label_id ); ?>-y"
			data-wp-bind--aria-checked="state.ariaChecked"
			data-wp-on--click="actions.toggle"
		><span></span></button>
		<span id="<?php echo esc_attr( $sb_label_id ); ?>-y" data-wp-class--is-active="state.isYearly"><?php echo esc_html( $attributes['yearlyLabel'] ?? '' ); ?></span>
		<?php if ( ! empty( $attributes['yearlyNote'] ) ) : ?>
			<em class="sb-pricing__note"><?php echo esc_html( $attributes['yearlyNote'] ); ?></em>
		<?php endif; ?>
	</div>

	<div class="sb-pricing__grid" style="--sb-cols:<?php echo (int) count( $sb_plans ); ?>">
		<?php foreach ( $sb_plans as $sb_plan ) : ?>
			<?php
			$sb_features = array_filter( array_map( 'trim', explode( "\n", (string) ( $sb_plan['features'] ?? '' ) ) ) );
			$sb_context  = array(
				'monthlyText' => $sb_format( $sb_plan['monthly'] ?? 0 ),
				'yearlyText'  => $sb_format( $sb_plan['yearly'] ?? 0 ),
			);
			?>
			<div class="sb-pricing__plan<?php echo ! empty( $sb_plan['featured'] ) ? ' is-featured' : ''; ?>" data-wp-context='<?php echo esc_attr( wp_json_encode( $sb_context ) ); ?>'>
				<?php if ( ! empty( $sb_plan['badge'] ) ) : ?>
					<span class="sb-pricing__badge"><?php echo esc_html( $sb_plan['badge'] ); ?></span>
				<?php endif; ?>
				<h3 class="sb-pricing__name"><?php echo esc_html( wp_strip_all_tags( $sb_plan['name'] ?? '' ) ); ?></h3>
				<?php if ( ! empty( $sb_plan['description'] ) ) : ?>
					<p class="sb-pricing__desc"><?php echo esc_html( wp_strip_all_tags( $sb_plan['description'] ) ); ?></p>
				<?php endif; ?>
				<p class="sb-pricing__price" aria-live="polite">
					<span class="sb-pricing__amount" data-wp-text="state.price"></span>
					<span class="sb-pricing__period" data-wp-text="state.period"></span>
				</p>
				<?php if ( $sb_features ) : ?>
					<ul class="sb-pricing__features">
						<?php foreach ( $sb_features as $sb_feature ) : ?>
							<li><?php echo esc_html( $sb_feature ); ?></li>
						<?php endforeach; ?>
					</ul>
				<?php endif; ?>
				<?php if ( ! empty( $sb_plan['cta'] ) ) : ?>
					<a class="sb-pricing__cta wp-element-button" href="<?php echo esc_url( $sb_plan['url'] ?? '#' ); ?>"><?php echo esc_html( wp_strip_all_tags( $sb_plan['cta'] ) ); ?></a>
				<?php endif; ?>
			</div>
		<?php endforeach; ?>
	</div>
</div>
