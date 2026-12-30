// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://eduardomango.com.ar',
  output: 'static',
  vite: {
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
