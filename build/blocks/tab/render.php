<?php
/**
 * Tab panel. Ids, ARIA and visibility are added by the parent Tabs block.
 *
 * @package StudioBlocks
 *
 * @var string $content Inner blocks HTML.
 */

defined( 'ABSPATH' ) || exit;
?>
<div class="sb-tabs__panel" role="tabpanel" tabindex="0"><?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Rendered blocks. ?></div>
