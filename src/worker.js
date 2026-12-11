// Wegbegleiter: liefert die App-Dateien und reicht das Wetter von der vorhandenen Wetter-Schnittstelle durch.
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/api/wetter') {
      const lang = url.searchParams.get('lang') === 'en' ? 'en' : 'de';
      try {
        const r = await env.WETTER.fetch(new Request('https://wetter/api/biowetter?lang=' + lang, req));
        const j = await r.json();
        const out = { ok: !!j.ok, temp: j.temp, code: j.code, text: j.text, druck: j.druck, quelle: j.quelle };
        return new Response(JSON.stringify(out), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=600' } });
      } catch (e) {
        return new Response('{"ok":false}', { status: 502, headers: { 'Content-Type': 'application/json' } });
      }
    }
    return env.ASSETS.fetch(req);
  }
};
