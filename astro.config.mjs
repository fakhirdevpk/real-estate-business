import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import tailwindcss from '@tailwindcss/vite';
import yaml from '@rollup/plugin-yaml';

paths: '';

export default defineConfig({
	compressHTML: true,
	security: {
		checkOrigin: false
	},
	i18n: {
		locales: ["es", "en"],
		defaultLocale: "en",
	},
	integrations: [svelte()],
	vite: {
		plugins: [tailwindcss(), yaml()]
	}
});
