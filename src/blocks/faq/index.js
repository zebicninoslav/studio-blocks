import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, RichText, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, ToggleControl, SelectControl, Button } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import metadata from './block.json';

function Edit( { attributes, setAttributes } ) {
	const { items, allowMultiple, firstOpen, schema, headingLevel } = attributes;

	const update = ( index, key, value ) => {
		const next = items.map( ( item, i ) => ( i === index ? { ...item, [ key ]: value } : item ) );
		setAttributes( { items: next } );
	};
	const move = ( index, dir ) => {
		const target = index + dir;
		if ( target < 0 || target >= items.length ) {
			return;
		}
		const next = [ ...items ];
		[ next[ index ], next[ target ] ] = [ next[ target ], next[ index ] ];
		setAttributes( { items: next } );
	};
	const remove = ( index ) => setAttributes( { items: items.filter( ( _, i ) => i !== index ) } );
	const add = () => setAttributes( { items: [ ...items, { question: '', answer: '' } ] } );

	const Tag = 'h' + headingLevel;

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Behaviour', 'studio-blocks' ) }>
					<ToggleControl
						label={ __( 'Allow several open at once', 'studio-blocks' ) }
						checked={ allowMultiple }
						onChange={ ( v ) => setAttributes( { allowMultiple: v } ) }
						__nextHasNoMarginBottom
					/>
					<ToggleControl
						label={ __( 'Open the first question', 'studio-blocks' ) }
						checked={ firstOpen }
						onChange={ ( v ) => setAttributes( { firstOpen: v } ) }
						__nextHasNoMarginBottom
					/>
					<ToggleControl
						label={ __( 'Add FAQPage schema (SEO)', 'studio-blocks' ) }
						help={ __( 'Helps Google show your questions as rich results.', 'studio-blocks' ) }
						checked={ schema }
						onChange={ ( v ) => setAttributes( { schema: v } ) }
						__nextHasNoMarginBottom
					/>
					<SelectControl
						label={ __( 'Question heading level', 'studio-blocks' ) }
						value={ String( headingLevel ) }
						options={ [ 2, 3, 4, 5 ].map( ( l ) => ( { label: 'H' + l, value: String( l ) } ) ) }
						onChange={ ( v ) => setAttributes( { headingLevel: Number( v ) } ) }
						__nextHasNoMarginBottom
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...useBlockProps( { className: 'sb-faq' } ) }>
				{ items.map( ( item, i ) => (
					<div className="sb-faq__item is-open" key={ i }>
						<RichText
							tagName={ Tag }
							className="sb-faq__question sb-faq__question--edit"
							value={ item.question }
							onChange={ ( v ) => update( i, 'question', v ) }
							placeholder={ __( 'Question…', 'studio-blocks' ) }
							allowedFormats={ [] }
						/>
						<RichText
							tagName="div"
							className="sb-faq__answer-inner sb-faq__answer--edit"
							value={ item.answer }
							onChange={ ( v ) => update( i, 'answer', v ) }
							placeholder={ __( 'Answer…', 'studio-blocks' ) }
							allowedFormats={ [ 'core/bold', 'core/italic', 'core/link' ] }
						/>
						<div className="sb-faq__tools">
							<Button size="small" icon="arrow-up-alt2" label={ __( 'Move up', 'studio-blocks' ) } onClick={ () => move( i, -1 ) } disabled={ i === 0 } />
							<Button size="small" icon="arrow-down-alt2" label={ __( 'Move down', 'studio-blocks' ) } onClick={ () => move( i, 1 ) } disabled={ i === items.length - 1 } />
							<Button size="small" icon="trash" label={ __( 'Remove', 'studio-blocks' ) } onClick={ () => remove( i ) } isDestructive />
						</div>
					</div>
				) ) }
				<Button variant="secondary" onClick={ add } className="sb-faq__add">
					{ __( 'Add question', 'studio-blocks' ) }
				</Button>
			</div>
		</>
	);
}

registerBlockType( metadata.name, {
	icon: (
		<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
			<path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" strokeWidth="1.5" fill="none" />
			<path d="M18 16l2 2-2 2" stroke="currentColor" strokeWidth="1.5" fill="none" />
		</svg>
	),
	edit: Edit,
	save: () => null,
} );
