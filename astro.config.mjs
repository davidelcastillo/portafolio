import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://davidelcastillo.netlify.app',
  vite: { plugins: [tailwindcss()] },
});
