import { defineConfig } from 'vite';
import { viteStaticCopy } from 'vite-plugin-static-copy';

export default defineConfig({
  server: {
    port: 3000,
  },
  base: './',
  plugins: [
    viteStaticCopy({
      targets: [
        {
          src: 'src/sounds/*',
          dest: 'sounds',
        },
      ],
    }),
  ],
});
