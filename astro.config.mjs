import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import tailwindcss from '@tailwindcss/vite';
import yaml from '@rollup/plugin-yaml';
import lucidePreprocess from "vite-plugin-lucide-preprocess";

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
		plugins: [tailwindcss(), yaml(), lucidePreprocess() /* , ... */]
	}
});
