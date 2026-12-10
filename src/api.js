import { endpoints } from '../shared/engine.js';

/** Calls a Vercel function. If it can't be reached, runs the same code in the browser. */
export async function request(name, method, input) {
  const query = method === 'GET' ? `?${new URLSearchParams(input)}` : '';
  const started = performance.now();
  const finish = (status, body, via) => ({
    kind: 'call', method, path: `/api/${name}`, input, status, body, via,
    ms: Math.round(performance.now() - started),
  });
  try {
    const res = await fetch(`/api/${name}${query}`, {
      method,
      headers: method === 'POST' ? { 'content-type': 'application/json' } : undefined,
      body: method === 'POST' ? JSON.stringify(input) : undefined,
      signal: AbortSignal.timeout(5000),
    });
    if (!res.headers.get('content-type')?.includes('json')) throw new Error('No API here');
    return finish(res.status, await res.json(), 'server');
  } catch {
    await new Promise((done) => setTimeout(done, 140));
    const { status, body } = endpoints[name](input);
    return finish(status, body, 'browser');
  }
}
