const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

function readSupabaseUrl() {
  if (process.env.SUPABASE_URL) return process.env.SUPABASE_URL;
  try {
    const cfg = fs.readFileSync(path.join(process.cwd(), "config.js"), "utf8");
    return (cfg.match(/SUPABASE_URL:\s*["']([^"']+)["']/) || [])[1] || "";
  } catch {
    return "";
  }
}

function safeEqual(a, b) {
  const ha = crypto.createHash("sha256").update(String(a || "")).digest();
  const hb = crypto.createHash("sha256").update(String(b || "")).digest();
  return crypto.timingSafeEqual(ha, hb);
}

function buildSupabaseHeaders(serviceKey, extra = {}) {
  const headers = {
    apikey: serviceKey,
    "Content-Type": "application/json",
    ...extra
  };
  if (!serviceKey.startsWith("sb_secret_")) {
    headers.Authorization = `Bearer ${serviceKey}`;
  }
  return headers;
}

module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");

  const adminSecret = process.env.ADMIN_SECRET || "";
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  const supabaseUrl = readSupabaseUrl();

  if (!adminSecret || !serviceKey || !supabaseUrl) {
    return res.status(503).json({
      error: "Sunucu ortam değişkenleri eksik. Vercel Settings -> Environment Variables içine ADMIN_SECRET ve SUPABASE_SERVICE_ROLE_KEY ekleyin."
    });
  }

  const providedSecret = req.headers["x-admin-secret"] || "";
  if (!providedSecret || !safeEqual(providedSecret, adminSecret)) {
    return res.status(401).json({ error: "Geçersiz yönetici şifresi." });
  }

  try {
    if (req.method === "GET") {
      const q = String(req.query?.q || "").trim().toLowerCase().replace(/[^a-z0-9_-]/g, "");
      let apiUrl = `${supabaseUrl}/rest/v1/profiles?select=id,username,is_pro,views_count,created_at,updated_at&order=created_at.desc&limit=250`;
      if (q) {
        apiUrl += `&username=ilike.*${encodeURIComponent(q)}*`;
      }
      const resp = await fetch(apiUrl, {
        headers: buildSupabaseHeaders(serviceKey)
      });
      const data = await resp.json();
      if (!resp.ok) {
        return res.status(resp.status).json({ error: data?.message || "Veri alınamadı." });
      }
      return res.status(200).json({ profiles: Array.isArray(data) ? data : [] });
    }

    if (req.method === "POST") {
      const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
      const id = String(body.id || "").trim();
      if (!id) {
        return res.status(400).json({ error: "Kullanıcı ID gerekli." });
      }
      const nextPro = !!body.is_pro;

      const resp = await fetch(
        `${supabaseUrl}/rest/v1/profiles?id=eq.${encodeURIComponent(id)}`,
        {
          method: "PATCH",
          headers: buildSupabaseHeaders(serviceKey, { Prefer: "return=representation" }),
          body: JSON.stringify({ is_pro: nextPro, updated_at: new Date().toISOString() })
        }
      );
      const data = await resp.json();
      if (!resp.ok) {
        return res.status(resp.status).json({ error: data?.message || "Güncelleme başarısız." });
      }
      return res.status(200).json({ profile: Array.isArray(data) ? data[0] : data });
    }

    if (req.method === "DELETE") {
      const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
      const id = String(body.id || req.query?.id || "").trim();
      if (!id) {
        return res.status(400).json({ error: "Kullanıcı ID gerekli." });
      }

      const authResp = await fetch(
        `${supabaseUrl}/auth/v1/admin/users/${encodeURIComponent(id)}`,
        {
          method: "DELETE",
          headers: buildSupabaseHeaders(serviceKey)
        }
      );

      if (!authResp.ok && authResp.status !== 404) {
        const authErr = await authResp.json().catch(() => ({}));
        return res.status(authResp.status).json({ error: authErr?.msg || authErr?.message || "Kullanıcı silinemedi." });
      }

      await fetch(`${supabaseUrl}/rest/v1/profiles?id=eq.${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: buildSupabaseHeaders(serviceKey)
      });

      return res.status(200).json({ deleted: true, id });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    return res.status(500).json({ error: err?.message || "Sunucu hatası." });
  }
};
