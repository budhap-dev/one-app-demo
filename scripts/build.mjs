// Bundles the app into dist/. Vercel runs this, and so does `npm run dev`.
import { build } from 'esbuild';
import { cpSync, rmSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
cpSync('public', 'dist', { recursive: true });

await build({
  entryPoints: { app: 'src/main.jsx', 'store/store': 'src/store-page.js' },
  outdir: 'dist',
  bundle: true,
  minify: true,
  format: 'esm',
  target: 'es2021',
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  external: ['/fonts/*'],
  logLevel: 'info',
});
