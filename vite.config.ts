import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { fileURLToPath } from 'node:url';
import { defineConfig, searchForWorkspaceRoot } from 'vite';

export default defineConfig({
	css: { lightningcss: { errorRecovery: true } },
	envDir: '../../../',
	plugins: [
		tailwindcss(),
		sveltekit({
			adapter: adapter({
				fallback: 'index.html',
				precompress: false,
				strict: true,
			}),
			env: {
				dir: '../../..',
			},
			files: {
				appTemplate: fileURLToPath(new URL('../../shared/kit/src/app.html', import.meta.url)),
				hooks: { server: fileURLToPath(new URL('../../shared/kit/src/hooks.server.static.ts', import.meta.url)) },
			},
			experimental: {
				remoteFunctions: true,
				// No src/env.ts on purpose: explicit env vars make the static fallback eagerly import
				// /_app/env.js — a module only a server runtime serves — so the deployed SPA fallback
				// answered it with index.html (MIME error, site down).
			},
			compilerOptions: {
				experimental: {
					async: true,
				},
			},
			// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
			dynamicCompileOptions: ({ filename }) => (filename.split(/[/\\]/).includes('node_modules') ? undefined : { runes: true }),
		}),
	],
	server: { port: 3000, strictPort: true, fs: { allow: [searchForWorkspaceRoot(process.cwd())] } },
});
