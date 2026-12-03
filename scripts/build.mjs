/**
 * Tiny, fast build for WordPress blocks (no webpack needed).
 *
 * - src/blocks/<name>/index.js → build/blocks/<name>/index.js   (editor, IIFE)
 *   @wordpress/* imports map to the wp.* globals WordPress already loads, and
 *   an index.asset.php file lists them as script dependencies, exactly like
 *   @wordpress/scripts does.
 * - src/blocks/<name>/view.js  → build/blocks/<name>/view.js    (ES module)
 *   @wordpress/interactivity stays a bare import, resolved by WordPress's
 *   import map (Script Modules API).
 * - block.json, render.php and *.css are copied as-is.
 *
 * Usage: npm run build   |   npm run start (watch mode)
 */
import * as esbuild from 'esbuild';
import { readdirSync, mkdirSync, copyFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join( dirname( fileURLToPath( import.meta.url ) ), '..' );
const srcDir = join( root, 'src/blocks' );
const outDir = join( root, 'build/blocks' );
const watch = process.argv.includes( '--watch' );

const toCamel = ( s ) => s.replace( /-([a-z])/g, ( _, c ) => c.toUpperCase() );

/** Map `import { x } from '@wordpress/foo'` to `window.wp.foo` and collect deps. */
function wpGlobals( deps ) {
	return {
		name: 'wp-globals',
		setup( build ) {
			build.onResolve( { filter: /^@wordpress\// }, ( args ) => ( {
				path: args.path,
				namespace: 'wp-global',
			} ) );
			build.onLoad( { filter: /.*/, namespace: 'wp-global' }, ( args ) => {
				const pkg = args.path.replace( '@wordpress/', '' );
				deps.add( 'wp-' + pkg );
				return { contents: `module.exports = window.wp.${ toCamel( pkg ) };`, loader: 'js' };
			} );
		},
	};
}

async function buildBlock( name ) {
	const src = join( srcDir, name );
	const out = join( outDir, name );
	mkdirSync( out, { recursive: true } );

	for ( const file of [ 'block.json', 'render.php', 'style.css', 'editor.css' ] ) {
		if ( existsSync( join( src, file ) ) ) {
			copyFileSync( join( src, file ), join( out, file ) );
		}
	}

	// Editor script.
	const deps = new Set( [ 'wp-element' ] );
	await esbuild.build( {
		entryPoints: [ join( src, 'index.js' ) ],
		outfile: join( out, 'index.js' ),
		bundle: true,
		format: 'iife',
		target: 'es2020',
		minify: ! watch,
		jsx: 'transform',
		jsxFactory: 'window.wp.element.createElement',
		jsxFragment: 'window.wp.element.Fragment',
		loader: { '.js': 'jsx' },
		plugins: [ wpGlobals( deps ) ],
		logLevel: 'error',
	} );
	const list = [ ...deps ].sort().map( ( d ) => `'${ d }'` ).join( ', ' );
	writeFileSync(
		join( out, 'index.asset.php' ),
		`<?php return array( 'dependencies' => array( ${ list } ), 'version' => '${ Date.now().toString( 36 ) }' );\n`
	);

	// Front-end Interactivity module.
	if ( existsSync( join( src, 'view.js' ) ) ) {
		await esbuild.build( {
			entryPoints: [ join( src, 'view.js' ) ],
			outfile: join( out, 'view.js' ),
			bundle: true,
			format: 'esm',
			target: 'es2020',
			minify: ! watch,
			external: [ '@wordpress/interactivity' ],
			logLevel: 'error',
		} );
		writeFileSync(
			join( out, 'view.asset.php' ),
			`<?php return array( 'dependencies' => array( '@wordpress/interactivity' ), 'version' => '${ Date.now().toString( 36 ) }' );\n`
		);
	}
	console.log( `✓ ${ name }` );
}

async function buildAll() {
	const start = Date.now();
	if ( existsSync( outDir ) ) {
		rmSync( outDir, { recursive: true } );
	}
	const blocks = readdirSync( srcDir, { withFileTypes: true } ).filter( ( d ) => d.isDirectory() ).map( ( d ) => d.name );
	for ( const b of blocks ) {
		await buildBlock( b );
	}
	console.log( `Built ${ blocks.length } blocks in ${ Date.now() - start } ms` );
}

await buildAll();

if ( watch ) {
	const { watch: fsWatch } = await import( 'node:fs' );
	let timer;
	fsWatch( join( root, 'src' ), { recursive: true }, () => {
		clearTimeout( timer );
		timer = setTimeout( () => buildAll().catch( ( e ) => console.error( e.message ) ), 120 );
	} );
	console.log( 'Watching src/ …' );
}
