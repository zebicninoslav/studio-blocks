/**
 * Stats counter: Interactivity API store.
 * Counts up once, when the number scrolls into view. Skipped entirely for
 * users who prefer reduced motion: the server-rendered number stays.
 */
import { store, getContext, getElement } from '@wordpress/interactivity';

const reduceMotion = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
const easeOutExpo = ( t ) => ( t === 1 ? 1 : 1 - Math.pow( 2, -10 * t ) );

store( 'studio-blocks/counter', {
	callbacks: {
		observe() {
			if ( reduceMotion || ! ( 'IntersectionObserver' in window ) ) {
				return;
			}
			const { ref } = getElement();
			const { target, decimals, duration } = getContext();
			const format = new Intl.NumberFormat( document.documentElement.lang || undefined, {
				minimumFractionDigits: decimals,
				maximumFractionDigits: decimals,
			} );
			const finalText = ref.textContent;

			ref.textContent = format.format( 0 );

			const observer = new IntersectionObserver(
				( entries ) => {
					if ( ! entries[ 0 ].isIntersecting ) {
						return;
					}
					observer.disconnect();
					const start = performance.now();
					const tick = ( now ) => {
						const t = Math.min( 1, ( now - start ) / duration );
						ref.textContent = t < 1 ? format.format( target * easeOutExpo( t ) ) : finalText;
						if ( t < 1 ) {
							requestAnimationFrame( tick );
						}
					};
					requestAnimationFrame( tick );
				},
				{ threshold: 0.4 }
			);
			observer.observe( ref );

			return () => observer.disconnect();
		},
	},
} );
