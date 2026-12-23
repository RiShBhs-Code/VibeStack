import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  build: { inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
  server: { host: '127.0.0.1', port: 8000 },
  vite: {
    plugins: [tailwindcss()],
    server: { strictPort: true },
    preview: { host: '127.0.0.1', port: 8000, strictPort: true },
  },
});
