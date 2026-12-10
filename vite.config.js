// Builds the app into dist/, and runs it locally with hot reload.
// Vercel runs the /api functions itself. Locally, mockApi() runs the same files.
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/** Answers /api/* with the matching file in api/, shaped like a Vercel function call. */
function mockApi() {
  const handle = (load) => async (req, res, next) => {
    const url = new URL(req.url, 'http://localhost');
    const name = url.pathname.match(/^\/api\/([a-z]+)$/)?.[1];
    const file = name && resolve('api', `${name}.js`);
    if (!file || !existsSync(file)) return next();
    try {
      let raw = '';
      for await (const chunk of req) raw += chunk;
      req.query = Object.fromEntries(url.searchParams);
      req.body = raw ? JSON.parse(raw) : undefined;
      res.status = (code) => { res.statusCode = code; return res; };
      res.json = (data) => { res.setHeader('content-type', 'application/json'); res.end(JSON.stringify(data)); };
      const { default: handler } = await load(file);
      await handler(req, res);
    } catch (error) {
      res.statusCode = 500;
      res.setHeader('content-type', 'application/json');
      res.end(JSON.stringify({ error: String(error), trace: [] }));
    }
  };
  return {
    name: 'mock-api',
    // In development, edits to api/ and shared/ are picked up without a restart.
    configureServer: (server) => { server.middlewares.use(handle((file) => server.ssrLoadModule(file))); },
    configurePreviewServer: (server) => { server.middlewares.use(handle((file) => import(pathToFileURL(file).href))); },
  };
}

export default defineConfig({
  plugins: [react(), mockApi()],
  server: { port: 3000 },
  preview: { port: 3000 },
});
