import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd(), '');
	const production = mode === 'production';

	return {
		plugins: [react()],

		base: env.PUBLIC_PATH || '/',

		server: {
			port: 8080,
			open: true,
		},

		build: {
			outDir: 'dist',
			rollupOptions: {
				output: {
					entryFileNames: production
						? 'static/scripts/[name].[hash].js'
						: 'static/scripts/[name].js',

					chunkFileNames: 'static/scripts/[name].[hash].bundle.js',
				},
			},
		},

		css: {
			modules: {
				generateScopedName: '[name]__[local]__[hash:base64:5]',
			},
		},
	};
});
