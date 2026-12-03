import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, InspectorControls, RichText } from '@wordpress/block-editor';
import { PanelBody, TextControl, RangeControl, Button } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import metadata from './block.json';

function Edit( { attributes, setAttributes } ) {
	const { items, duration } = attributes;
	const update = ( index, key, value ) =>
		setAttributes( { items: items.map( ( it, i ) => ( i === index ? { ...it, [ key ]: value } : it ) ) } );
	const add = () => setAttributes( { items: [ ...items, { value: 100, prefix: '', suffix: '', label: __( 'New stat', 'studio-blocks' ) } ] } );
	const remove = ( index ) => setAttributes( { items: items.filter( ( _, i ) => i !== index ) } );
	const blockProps = useBlockProps( { className: 'sb-counter', style: { '--sb-cols': Math.max( 1, items.length ) } } );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Animation', 'studio-blocks' ) }>
					<RangeControl
						label={ __( 'Duration (ms)', 'studio-blocks' ) }
						value={ duration }
						min={ 300 }
						max={ 4000 }
						step={ 100 }
						onChange={ ( v ) => setAttributes( { duration: v } ) }
						__nextHasNoMarginBottom
					/>
				</PanelBody>
				{ items.map( ( item, i ) => (
					<PanelBody key={ i } title={ item.label || __( 'Stat', 'studio-blocks' ) + ' ' + ( i + 1 ) } initialOpen={ false }>
						<TextControl type="number" label={ __( 'Number', 'studio-blocks' ) } value={ item.value } onChange={ ( v ) => update( i, 'value', Number( v ) || 0 ) } __nextHasNoMarginBottom />
						<TextControl label={ __( 'Prefix', 'studio-blocks' ) } value={ item.prefix } onChange={ ( v ) => update( i, 'prefix', v ) } __nextHasNoMarginBottom />
						<TextControl label={ __( 'Suffix', 'studio-blocks' ) } value={ item.suffix } onChange={ ( v ) => update( i, 'suffix', v ) } __nextHasNoMarginBottom />
						<Button isDestructive variant="link" onClick={ () => remove( i ) }>{ __( 'Remove', 'studio-blocks' ) }</Button>
					</PanelBody>
				) ) }
				<PanelBody>
					<Button variant="secondary" onClick={ add }>{ __( 'Add stat', 'studio-blocks' ) }</Button>
				</PanelBody>
			</InspectorControls>
			<div { ...blockProps }>
				{ items.map( ( item, i ) => (
					<div className="sb-counter__item" key={ i }>
						<span className="sb-counter__number">{ item.prefix }{ item.value }{ item.suffix }</span>
						<RichText tagName="span" className="sb-counter__label" value={ item.label } onChange={ ( v ) => update( i, 'label', v ) } allowedFormats={ [] } placeholder={ __( 'Label', 'studio-blocks' ) } />
					</div>
				) ) }
			</div>
		</>
	);
}

registerBlockType( metadata.name, {
	icon: (
		<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
			<path d="M4 20V10M10 20V4M16 20v-7M22 20H2" stroke="currentColor" strokeWidth="1.5" fill="none" />
		</svg>
	),
	edit: Edit,
	save: () => null,
} );
