import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: undefined,
			precompress: false,
			strict: true
		}),
		paths: {
			// Per GitHub Pages: BASE_PATH=/nome-repo npm run build
			base: process.env.BASE_PATH ?? ''
		}
	}
};

export default config;
