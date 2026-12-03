import { registerBlockType, createBlock } from '@wordpress/blocks';
import { useBlockProps, useInnerBlocksProps, InnerBlocks, InspectorControls, BlockControls, store as blockEditorStore } from '@wordpress/block-editor';
import { PanelBody, SelectControl, ToolbarButton } from '@wordpress/components';
import { useSelect, useDispatch } from '@wordpress/data';
import { useState, useEffect } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import metadata from './block.json';

const TEMPLATE = [
	[ 'studio-blocks/tab', { title: __( 'Overview', 'studio-blocks' ) }, [ [ 'core/paragraph', { placeholder: __( 'Tab content…', 'studio-blocks' ) } ] ] ],
	[ 'studio-blocks/tab', { title: __( 'Details', 'studio-blocks' ) }, [ [ 'core/paragraph', { placeholder: __( 'Tab content…', 'studio-blocks' ) } ] ] ],
];

function Edit( { clientId, attributes, setAttributes } ) {
	const { variant } = attributes;
	const [ active, setActive ] = useState( 0 );

	const tabs = useSelect( ( select ) => select( blockEditorStore ).getBlocks( clientId ), [ clientId ] );
	const selectedId = useSelect( ( select ) => select( blockEditorStore ).getSelectedBlockClientId(), [] );
	const parents = useSelect( ( select ) => ( selectedId ? select( blockEditorStore ).getBlockParents( selectedId ) : [] ), [ selectedId ] );
	const { insertBlock, updateBlockAttributes } = useDispatch( blockEditorStore );

	// Follow the selection: selecting content inside a tab shows that tab.
	useEffect( () => {
		const index = tabs.findIndex( ( t ) => t.clientId === selectedId || parents.includes( t.clientId ) );
		if ( index >= 0 && index !== active ) {
			setActive( index );
		}
	}, [ selectedId, parents, tabs ] ); // eslint-disable-line react-hooks/exhaustive-deps

	const safeActive = Math.min( active, Math.max( tabs.length - 1, 0 ) );

	const addTab = () => {
		const block = createBlock( 'studio-blocks/tab', { title: __( 'New tab', 'studio-blocks' ) }, [ createBlock( 'core/paragraph' ) ] );
		insertBlock( block, tabs.length, clientId );
		setActive( tabs.length );
	};

	const blockProps = useBlockProps( { className: `sb-tabs is-variant-${ variant }` } );
	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'sb-tabs__panels', 'data-active': safeActive },
		{ allowedBlocks: [ 'studio-blocks/tab' ], template: TEMPLATE, renderAppender: false, orientation: 'vertical' }
	);

	return (
		<>
			<BlockControls group="other">
				<ToolbarButton onClick={ addTab }>{ __( 'Add tab', 'studio-blocks' ) }</ToolbarButton>
			</BlockControls>
			<InspectorControls>
				<PanelBody title={ __( 'Style', 'studio-blocks' ) }>
					<SelectControl
						label={ __( 'Tab style', 'studio-blocks' ) }
						value={ variant }
						options={ [
							{ label: __( 'Underline', 'studio-blocks' ), value: 'underline' },
							{ label: __( 'Pills', 'studio-blocks' ), value: 'pills' },
						] }
						onChange={ ( value ) => setAttributes( { variant: value } ) }
						__nextHasNoMarginBottom
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...blockProps }>
				<div className="sb-tabs__list" role="tablist">
					{ tabs.map( ( tab, i ) => (
						<div
							key={ tab.clientId }
							role="tab"
							tabIndex={ 0 }
							aria-selected={ i === safeActive }
							className="sb-tabs__tab"
							onClick={ () => setActive( i ) }
							onKeyDown={ ( e ) => e.key === 'Enter' && setActive( i ) }
						>
							{ i === safeActive ? (
								<input
									className="sb-tabs__title-input"
									value={ tab.attributes.title }
									placeholder={ __( 'Tab title', 'studio-blocks' ) }
									aria-label={ __( 'Tab title', 'studio-blocks' ) }
									onChange={ ( e ) => updateBlockAttributes( tab.clientId, { title: e.target.value } ) }
									size={ Math.max( 6, ( tab.attributes.title || '' ).length ) }
								/>
							) : (
								tab.attributes.title || __( 'Untitled', 'studio-blocks' )
							) }
						</div>
					) ) }
					<button type="button" className="sb-tabs__add" onClick={ addTab } aria-label={ __( 'Add tab', 'studio-blocks' ) }>
						+
					</button>
				</div>
				<div { ...innerBlocksProps } />
			</div>
		</>
	);
}

registerBlockType( metadata.name, {
	icon: (
		<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
			<path d="M3 6h6v3H3zM10 6h5v3h-5zM3 10h18v9H3z" fill="none" stroke="currentColor" strokeWidth="1.5" />
		</svg>
	),
	edit: Edit,
	save: () => <InnerBlocks.Content />,
} );
