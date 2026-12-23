import { defineConfig } from 'astro/config';
export default defineConfig({ redirects: { '/resume': '/experience' }, build: { inlineStylesheets: 'always' } });
