/**
 * FAQ accordion: Interactivity API store.
 */
import { store, getContext } from '@wordpress/interactivity';

const { state } = store( 'studio-blocks/faq', {
	state: {
		get isOpen() {
			const ctx = getContext();
			return ctx.open.includes( ctx.index );
		},
		get isClosed() {
			return ! state.isOpen;
		},
	},
	actions: {
		toggle() {
			const ctx = getContext();
			if ( ctx.open.includes( ctx.index ) ) {
				ctx.open = ctx.open.filter( ( i ) => i !== ctx.index );
			} else {
				ctx.open = ctx.multiple ? [ ...ctx.open, ctx.index ] : [ ctx.index ];
			}
		},
	},
} );
