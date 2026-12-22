import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function formRoutePlugin() {
  const rewriteFormPath = (req, _res, next) => {
    if (req.url) {
      const [pathname, search = ''] = req.url.split('?');
      if (pathname === '/form' || pathname === '/form/') {
        req.url = `/form/index.html${search ? `?${search}` : ''}`;
      }
    }
    next();
  };

  return {
    name: 'form-route-rewrite',
    configureServer(server) {
      server.middlewares.use(rewriteFormPath);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewriteFormPath);
    },
  };
}

export default defineConfig({
  plugins: [formRoutePlugin(), react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        form: fileURLToPath(new URL('./form/index.html', import.meta.url)),
      },
      output: {
        assetFileNames: 'assets/app-[hash][extname]',
      },
    },
  },
});
