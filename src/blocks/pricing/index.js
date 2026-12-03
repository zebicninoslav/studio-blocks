import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, InspectorControls, RichText } from '@wordpress/block-editor';
import { PanelBody, TextControl, TextareaControl, ToggleControl, Button, __experimentalNumberControl as NumberControl } from '@wordpress/components';
import { useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import metadata from './block.json';

const NumberInput = NumberControl || TextControl;

function Edit( { attributes, setAttributes } ) {
	const { plans, currency, monthlyLabel, yearlyLabel, yearlyNote, perMonth, perYear, startYearly } = attributes;
	const [ yearly, setYearly ] = useState( startYearly );

	const updatePlan = ( index, key, value ) =>
		setAttributes( { plans: plans.map( ( p, i ) => ( i === index ? { ...p, [ key ]: value } : p ) ) } );
	const addPlan = () =>
		setAttributes( { plans: [ ...plans, { name: __( 'New plan', 'studio-blocks' ), description: '', monthly: 0, yearly: 0, features: '', cta: __( 'Get started', 'studio-blocks' ), url: '#', featured: false, badge: '' } ] } );
	const removePlan = ( index ) => setAttributes( { plans: plans.filter( ( _, i ) => i !== index ) } );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Billing', 'studio-blocks' ) }>
					<TextControl label={ __( 'Currency symbol', 'studio-blocks' ) } value={ currency } onChange={ ( v ) => setAttributes( { currency: v } ) } __nextHasNoMarginBottom />
					<TextControl label={ __( 'Monthly label', 'studio-blocks' ) } value={ monthlyLabel } onChange={ ( v ) => setAttributes( { monthlyLabel: v } ) } __nextHasNoMarginBottom />
					<TextControl label={ __( 'Yearly label', 'studio-blocks' ) } value={ yearlyLabel } onChange={ ( v ) => setAttributes( { yearlyLabel: v } ) } __nextHasNoMarginBottom />
					<TextControl label={ __( 'Yearly note', 'studio-blocks' ) } value={ yearlyNote } onChange={ ( v ) => setAttributes( { yearlyNote: v } ) } __nextHasNoMarginBottom />
					<TextControl label={ __( 'Per month suffix', 'studio-blocks' ) } value={ perMonth } onChange={ ( v ) => setAttributes( { perMonth: v } ) } __nextHasNoMarginBottom />
					<TextControl label={ __( 'Per year suffix', 'studio-blocks' ) } value={ perYear } onChange={ ( v ) => setAttributes( { perYear: v } ) } __nextHasNoMarginBottom />
					<ToggleControl label={ __( 'Show yearly prices first', 'studio-blocks' ) } checked={ startYearly } onChange={ ( v ) => setAttributes( { startYearly: v } ) } __nextHasNoMarginBottom />
				</PanelBody>
				{ plans.map( ( plan, i ) => (
					<PanelBody key={ i } title={ plan.name || __( 'Plan', 'studio-blocks' ) + ' ' + ( i + 1 ) } initialOpen={ false }>
						<NumberInput label={ __( 'Monthly price', 'studio-blocks' ) } value={ plan.monthly } onChange={ ( v ) => updatePlan( i, 'monthly', Number( v ) || 0 ) } />
						<NumberInput label={ __( 'Yearly price', 'studio-blocks' ) } value={ plan.yearly } onChange={ ( v ) => updatePlan( i, 'yearly', Number( v ) || 0 ) } />
						<TextareaControl label={ __( 'Features (one per line)', 'studio-blocks' ) } value={ plan.features } onChange={ ( v ) => updatePlan( i, 'features', v ) } __nextHasNoMarginBottom />
						<TextControl label={ __( 'Button link', 'studio-blocks' ) } value={ plan.url } onChange={ ( v ) => updatePlan( i, 'url', v ) } __nextHasNoMarginBottom />
						<TextControl label={ __( 'Badge', 'studio-blocks' ) } value={ plan.badge } onChange={ ( v ) => updatePlan( i, 'badge', v ) } __nextHasNoMarginBottom />
						<ToggleControl label={ __( 'Highlight this plan', 'studio-blocks' ) } checked={ plan.featured } onChange={ ( v ) => updatePlan( i, 'featured', v ) } __nextHasNoMarginBottom />
						<Button isDestructive variant="link" onClick={ () => removePlan( i ) }>{ __( 'Remove plan', 'studio-blocks' ) }</Button>
					</PanelBody>
				) ) }
				<PanelBody>
					<Button variant="secondary" onClick={ addPlan }>{ __( 'Add plan', 'studio-blocks' ) }</Button>
				</PanelBody>
			</InspectorControls>

			<div { ...useBlockProps( { className: 'sb-pricing' } ) }>
				<div className="sb-pricing__toggle">
					<span className={ ! yearly ? 'is-active' : '' }>{ monthlyLabel }</span>
					<button type="button" className="sb-pricing__switch" role="switch" aria-checked={ yearly } onClick={ () => setYearly( ! yearly ) }>
						<span />
					</button>
					<span className={ yearly ? 'is-active' : '' }>{ yearlyLabel }</span>
					{ yearlyNote && <em className="sb-pricing__note">{ yearlyNote }</em> }
				</div>
				<div className="sb-pricing__grid" style={ { '--sb-cols': Math.max( 1, plans.length ) } }>
					{ plans.map( ( plan, i ) => (
						<div className={ 'sb-pricing__plan' + ( plan.featured ? ' is-featured' : '' ) } key={ i }>
							{ plan.badge && <span className="sb-pricing__badge">{ plan.badge }</span> }
							<RichText tagName="h3" className="sb-pricing__name" value={ plan.name } onChange={ ( v ) => updatePlan( i, 'name', v ) } allowedFormats={ [] } placeholder={ __( 'Plan name', 'studio-blocks' ) } />
							<RichText tagName="p" className="sb-pricing__desc" value={ plan.description } onChange={ ( v ) => updatePlan( i, 'description', v ) } allowedFormats={ [] } placeholder={ __( 'Short description', 'studio-blocks' ) } />
							<p className="sb-pricing__price">
								<span className="sb-pricing__amount">{ currency }{ yearly ? plan.yearly : plan.monthly }</span>
								<span className="sb-pricing__period">{ yearly ? perYear : perMonth }</span>
							</p>
							<ul className="sb-pricing__features">
								{ String( plan.features || '' ).split( '\n' ).filter( Boolean ).map( ( f, j ) => <li key={ j }>{ f }</li> ) }
							</ul>
							<RichText tagName="span" className="sb-pricing__cta" value={ plan.cta } onChange={ ( v ) => updatePlan( i, 'cta', v ) } allowedFormats={ [] } placeholder={ __( 'Button text', 'studio-blocks' ) } />
						</div>
					) ) }
				</div>
			</div>
		</>
	);
}

registerBlockType( metadata.name, {
	icon: (
		<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
			<rect x="3" y="5" width="5" height="14" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" />
			<rect x="9.5" y="3" width="5" height="18" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" />
			<rect x="16" y="5" width="5" height="14" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" />
		</svg>
	),
	edit: Edit,
	save: () => null,
} );
