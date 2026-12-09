import { defineConfig, envField } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://portfolio-beatriz-vidal.vercel.app',
  output: 'static',
  build: {
    format: 'file',
  },
  trailingSlash: 'ignore',
  env: {
    schema: {
      PORTFOLIO_PROFILE: envField.enum({
        context: 'server',
        access: 'public',
        values: ['gestao', 'dev'],
        default: 'gestao',
      }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
