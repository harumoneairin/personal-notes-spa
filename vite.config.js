import { defineConfig, transformWithOxc } from 'vite';
import react from '@vitejs/plugin-react';

const handleJsAsJsx = (isProd) => ({
  name: 'handle-js-as-jsx',
  enforce: 'pre',
  async transform(code, id) {
    if (!id.match(/src\/.*\.js$/)) return null;

    const result = await transformWithOxc(code, id, {
      lang: 'jsx',
      jsx: {
        runtime: 'automatic',
        development: !isProd,
      },
    });

    return result ? { code: result.code, map: result.map } : null;
  },
});

export default defineConfig(({ mode }) => {
  const isProd = mode === 'production';
  return {
    plugins: [
      handleJsAsJsx(isProd),
      react(),
    ],
    optimizeDeps: {
      include: ['react', 'react-dom/client', 'react-router-dom', 'html-react-parser'],
      entries: [],
    },
    server: {
      port: 5173,
      open: true,
    },
  };
});
