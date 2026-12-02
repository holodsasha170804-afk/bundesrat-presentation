import { defineConfig } from 'vite';

export default defineConfig({
	build: {
		// The official reveal.js Highlight plugin bundles its syntax grammars.
		chunkSizeWarningLimit: 1200,
	},
});
