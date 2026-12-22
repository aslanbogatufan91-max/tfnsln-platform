const fs = require("fs");
const path = require("path");

function escapeAttr(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function readSupabaseConfig() {
  if (process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY) {
    return { url: process.env.SUPABASE_URL, key: process.env.SUPABASE_ANON_KEY };
  }
  try {
    const cfg = fs.readFileSync(path.join(process.cwd(), "config.js"), "utf8");
    const u = (cfg.match(/SUPABASE_URL:\s*["']([^"']+)["']/) || [])[1] || "";
    const k = (cfg.match(/SUPABASE_ANON_KEY:\s*["']([^"']+)["']/) || [])[1] || "";
    return { url: u, key: k };
  } catch {
    return { url: "", key: "" };
  }
}

async function loadViewerHtml(req) {
  const candidates = [
    path.join(process.cwd(), "viewer.html"),
    path.join(__dirname, "..", "viewer.html")
  ];
  for (const p of candidates) {
    try {
      if (fs.existsSync(p)) return fs.readFileSync(p, "utf8");
    } catch {}
  }
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const proto = req.headers["x-forwarded-proto"] || "https";
  if (host) {
    for (const target of [`${proto}://${host}/viewer.html`, `${proto}://${host}/viewer`]) {
      try {
        const resp = await fetch(target, { redirect: "follow" });
        if (resp.ok) return await resp.text();
      } catch {}
    }
  }
  return null;
}

module.exports = async (req, res) => {
  try {
    let html = await loadViewerHtml(req);
    if (!html) {
      res.status(404).send("viewer.html bulunamadi");
      return;
    }

    const rawUser = String(req.query?.u || "").toLowerCase().replace(/[^a-z0-9_-]/g, "");
    const { url, key } = readSupabaseConfig();

    if (rawUser && rawUser !== "ornek" && url.startsWith("https://") && !url.includes("SENIN-PROJE-ID") && key.length > 20) {
      try {
        const apiUrl = `${url}/rest/v1/profiles?username=eq.${encodeURIComponent(rawUser)}&select=username,profile_data&limit=1`;
        const headers = { apikey: key };
        if (!key.startsWith("sb_publishable_")) {
          headers.Authorization = `Bearer ${key}`;
        }
        const resp = await fetch(apiUrl, { headers });
        if (resp.ok) {
          const rows = await resp.json();
          const row = rows?.[0];
          const p = row?.profile_data?.profile;
          if (p) {
            const title = escapeAttr(row.profile_data.pageTitle || p.name || `@${rawUser}`);
            const desc = escapeAttr(p.bio || "Kişisel zevk vitrini.");
            const img = p.avatarUrl && p.avatarUrl.startsWith("http") ? escapeAttr(p.avatarUrl) : "";

            html = html
              .replace(/<title>.*?<\/title>/, `<title>${title} — tfnsln</title>`)
              .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${desc}" />`)
              .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${title}" />`)
              .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${desc}" />`)
              .replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${img}" />`);
          }
        }
      } catch {}
    }

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=300");
    res.status(200).send(html);
  } catch (err) {
    res.status(500).send("Sunucu hatasi: " + (err?.message || "bilinmiyor"));
  }
};
