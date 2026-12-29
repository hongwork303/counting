const APIS = {
  '/result.json': 'https://api.tgame365.com/frame/hilo_5s/result.json',
  '/result10.json': 'https://api.tgame365.com/frame/hilo/result.json',
};

export default {
  async fetch(request, env) {
    const API = APIS[new URL(request.url).pathname];
    if (!API) return env.ASSETS.fetch(request);
    try {
      const r = await fetch(`${API}?_=${Date.now()}`, {
        cache: 'no-store',
        signal: AbortSignal.timeout(5000),
      });
      return new Response(r.body, {
        status: r.status,
        headers: {
          'Content-Type': r.headers.get('Content-Type') || 'application/json',
          'Cache-Control': 'no-store',
        },
      });
    } catch (e) {
      return Response.json({ error: e.message }, { status: 502 });
    }
  },
};
