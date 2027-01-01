// Runs for /video/* only (see run_worker_first in wrangler.jsonc). Cloudflare's static files ignore Range
// requests, and Safari and iPhones won't play a video without them, so this answers those with 206 replies.
export default {
  async fetch(request, env) {
    const range = request.headers.get("Range");
    const headers = new Headers(request.headers);
    headers.delete("Range");
    if (range) { headers.delete("If-None-Match"); headers.delete("If-Modified-Since"); }
    const res = await env.ASSETS.fetch(new Request(request, { headers }));
    if (res.status !== 200) return res;

    const out = new Headers(res.headers);
    out.set("Accept-Ranges", "bytes");
    const m = /^bytes=(\d*)-(\d*)$/.exec(range || "");
    const ifRange = request.headers.get("If-Range");
    if (request.method !== "GET" || !m || (!m[1] && !m[2]) || (ifRange && ifRange !== res.headers.get("ETag"))) {
      return new Response(res.body, { status: 200, headers: out });
    }

    // "From the start to the end" is what players ask for first: pass the file straight through instead of holding it in memory.
    const total = Number(res.headers.get("Content-Length"));
    if (total && m[1] && Number(m[1]) === 0 && (!m[2] || Number(m[2]) >= total - 1)) {
      out.set("Content-Range", `bytes 0-${total - 1}/${total}`);
      return new Response(res.body, { status: 206, headers: out });
    }

    const body = await res.arrayBuffer();
    const size = body.byteLength;
    const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
    const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
    if (start >= size || (m[1] && m[2] && Number(m[2]) < start)) {
      out.set("Content-Range", `bytes */${size}`);
      out.delete("Content-Length");
      return new Response(null, { status: 416, headers: out });
    }
    out.set("Content-Range", `bytes ${start}-${end}/${size}`);
    out.set("Content-Length", String(end - start + 1));
    return new Response(body.slice(start, end + 1), { status: 206, headers: out });
  },
};
