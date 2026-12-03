/**
 * Tabs: Interactivity API store.
 */
import { store, getContext, getElement } from '@wordpress/interactivity';

const { state, actions } = store( 'studio-blocks/tabs', {
	state: {
		get isSelected() {
			const ctx = getContext();
			return ctx.active === ctx.index;
		},
		get tabIndex() {
			return state.isSelected ? 0 : -1;
		},
	},
	actions: {
		select() {
			const ctx = getContext();
			ctx.active = ctx.index;
		},
		onKeydown( event ) {
			const ctx = getContext();
			const { ref } = getElement();
			const tabs = Array.from( ref.parentElement.querySelectorAll( '[role="tab"]' ) );
			const last = tabs.length - 1;
			const map = { ArrowRight: ctx.index + 1, ArrowLeft: ctx.index - 1, Home: 0, End: last };
			if ( ! ( event.key in map ) ) {
				return;
			}
			event.preventDefault();
			let next = map[ event.key ];
			if ( next > last ) {
				next = 0;
			}
			if ( next < 0 ) {
				next = last;
			}
			ctx.active = next;
			tabs[ next ].focus();
		},
	},
} );

export { state, actions };
