import { defineConfig, loadEnv } from 'vite';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';

function rawgCatalog(key: string): Plugin {
  const endpoints = new Set(['/games', '/genres', '/platforms/lists/parents']);
  return {
    name: 'rawg-catalog',
    configureServer(server) {
      server.middlewares.use('/api/catalog', async (request, response) => {
        response.setHeader('Content-Type', 'application/json');
        response.setHeader('Cache-Control', 'no-store');
        if (request.method !== 'GET') {
          response.setHeader('Allow', 'GET');
          response.statusCode = 405;
          response.end('{}');
          return;
        }

        const local = new URL(request.url ?? '/', 'http://localhost');
        if (!endpoints.has(local.pathname)) {
          response.statusCode = 404;
          response.end('{}');
          return;
        }

        const upstream = new URL('https://api.rawg.io/api' + local.pathname);
        upstream.searchParams.set('key', key);
        if (local.pathname === '/games') {
          for (const filter of ['genres', 'parent_platforms']) {
            const value = local.searchParams.get(filter);
            if (value && /^\d{1,10}$/.test(value)) upstream.searchParams.set(filter, value);
          }
        }

        try {
          const result = await fetch(upstream, {
            redirect: 'error',
            signal: AbortSignal.timeout(10000),
          });
          if (!result.ok) {
            response.statusCode = [401, 403, 429].includes(result.status) ? result.status : 502;
            response.end('{}');
            return;
          }

          const { results } = await result.json();
          if (!Array.isArray(results)) throw new Error('Invalid catalog response');
          response.end(JSON.stringify({ results }));
        } catch {
          response.statusCode = 502;
          response.end('{}');
        }
      });
    },
  };
}

export default defineConfig(({ command, mode }) => {
  const key = loadEnv(mode, process.cwd(), 'RAWG_').RAWG_API_KEY?.trim();
  const live = command === 'serve' && Boolean(key);
  return {
    plugins: [react(), tsconfigPaths(), ...(live && key ? [rawgCatalog(key)] : [])],
    server: { host: '127.0.0.1' },
    define: { __RAWG_ENABLED__: JSON.stringify(live) },
  };
});
