import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Convert CSS Media Queries Level 4 range syntax (width>=...) emitted by Tailwind v4
// into standard min-width queries so older browsers/WebViews render desktop layouts properly.
const rewriteWidthQueries = (code) =>
  code.replace(/@media\s*\(\s*width\s*>=\s*([^)]+)\)/g, '@media (min-width:$1)');

const compatMediaQueriesPlugin = () => ({
  name: 'compat-media-queries',
  enforce: 'post',
  transform(code, id) {
    if (!id.includes('.css')) return null;
    if (!/@media\s*\(\s*width\s*>=\s*/.test(code)) return null;
    return { code: rewriteWidthQueries(code), map: null };
  },
  generateBundle(_, bundle) {
    for (const chunk of Object.values(bundle)) {
      if (chunk.type === 'asset' && chunk.fileName.endsWith('.css') && typeof chunk.source === 'string') {
        chunk.source = rewriteWidthQueries(chunk.source);
      }
    }
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    compatMediaQueriesPlugin(),
  ],
  build: {
    cssTarget: 'chrome90',
  },
  server: {
    host: true,
    proxy: {
      '/api': {
        target: process.env.VITE_API_URL || "http://localhost:3000",
        changeOrigin: true,
        secure: true,
      },
    },

  },
})
