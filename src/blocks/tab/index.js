import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, useInnerBlocksProps, InnerBlocks } from '@wordpress/block-editor';
import metadata from './block.json';

registerBlockType( metadata.name, {
	icon: (
		<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
			<path d="M3 8h7V5H3zM3 9h18v10H3z" fill="none" stroke="currentColor" strokeWidth="1.5" />
		</svg>
	),
	edit: () => {
		const blockProps = useBlockProps( { className: 'sb-tabs__panel' } );
		const innerBlocksProps = useInnerBlocksProps( blockProps, { templateLock: false } );
		return <div { ...innerBlocksProps } />;
	},
	save: () => <InnerBlocks.Content />,
} );
