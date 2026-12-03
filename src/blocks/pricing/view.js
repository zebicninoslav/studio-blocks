/**
 * Pricing table: Interactivity API store.
 */
import { store, getContext } from '@wordpress/interactivity';

store( 'studio-blocks/pricing', {
	state: {
		get price() {
			const ctx = getContext();
			return ctx.yearly ? ctx.yearlyText : ctx.monthlyText;
		},
		get period() {
			const ctx = getContext();
			return ctx.yearly ? ctx.perYear : ctx.perMonth;
		},
		get isYearly() {
			return !! getContext().yearly;
		},
		get isMonthly() {
			return ! getContext().yearly;
		},
		get ariaChecked() {
			return getContext().yearly ? 'true' : 'false';
		},
	},
	actions: {
		toggle() {
			const ctx = getContext();
			ctx.yearly = ! ctx.yearly;
		},
	},
} );
