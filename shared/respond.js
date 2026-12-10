// Turns an engine function into a Vercel function, with a short wait so it feels like a real service.
export async function respond(req, res, run) {
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body;
  await new Promise((done) => setTimeout(done, 90 + Math.random() * 120));
  const result = run({ ...req.query, ...body });
  res.setHeader('cache-control', 'no-store');
  res.status(result.status).json(result.body);
}
