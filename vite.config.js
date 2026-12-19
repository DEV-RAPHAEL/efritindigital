import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function adminPreviewSpa() {
  return {
    name: 'admin-preview-spa',
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = (req.url || '').split('?')[0];
        if (pathname === '/admin' || (pathname.startsWith('/admin/') && !pathname.startsWith('/admin/static/'))) {
          const adminHtml = path.resolve('dist/admin/index.html');
          if (fs.existsSync(adminHtml)) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            fs.createReadStream(adminHtml).pipe(res);
            return;
          }
        }
        next();
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), adminPreviewSpa()]
});
