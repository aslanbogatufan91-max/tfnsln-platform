// ============================================================================
// TFNSLN PLATFORM AYARLARI
// ============================================================================
// 1. Supabase projeni oluşturduktan sonra Settings -> API altından
//    Project URL ve anon/public key değerlerini aşağıya yapıştır.
window.TFNSLN_CONFIG = {
  SUPABASE_URL: "https://vfpqzxlmejarizltqxmn.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_CjyR-jdeTdilyuq1NrMq5Q_wx7EPBJg",
  BRAND_NAME: "tfnsln",
  PUBLIC_DOMAIN: "", // Canlı domainin (boş bırakılırsa otomatik mevcut site adresi kullanılır)
  PRO_PRICE_LABEL: "250 TL yerine 150 TL (Tek Seferlik · Ömür Boyu)",
  PRO_CONTACT_URL: "https://instagram.com/tfnsln_" // Pro aktivasyon / iletişim linkin
};

// Rezerve sistem yolları (kullanıcı adı olarak alınamaz)
window.RESERVED_USERNAMES = new Set([
  "studio",
  "viewer",
  "index",
  "api",
  "admin",
  "login",
  "register",
  "auth",
  "assets",
  "pro",
  "hakkimda",
  "iletisim"
]);

// Yeni kayıt olan her kullanıcıya açılan hazır, dolu vitrin taslağı
window.DEFAULT_PROFILE_DATA = {
  pageTitle: "Yeni Vitrin",
  theme: {
    bg: "#121110",
    surface: "#1A1816",
    text: "#EDE8E0",
    accent: "#D97757",
    fontPreset: "editorial",
    grain: true
  },
  profile: {
    name: "Adın Soyadın",
    handle: "@kullanici",
    bio: "Gece yarısı kahvesi, 35mm kareler ve iyi müzik peşinde. Sevdiğim şeyleri bıraktığım küçük köşem.",
    moodNote: "Şu an: Gece kahvesi & film müziği döngüsü",
    avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80",
    tags: ["İstanbul", "Gece kuşu", "Sinema"],
    links: [
      { label: "Son Çektiğim Fotoğraflar", url: "https://instagram.com" }
    ],
    socials: [
      { label: "Instagram", url: "https://instagram.com" },
      { label: "YT Music", url: "https://music.youtube.com" }
    ]
  },
  movies: {
    enabled: true,
    title: "Favori Filmler & Diziler",
    subtitle: "tıkla → Google'da incele",
    items: [
      {
        title: "Blade Runner 2049",
        year: "2017",
        posterUrl: "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg"
      },
      {
        title: "In the Mood for Love",
        year: "2000",
        posterUrl: "https://image.tmdb.org/t/p/w500/iYypPT4bhqXfq1b6EnmxvRt6b2Y.jpg"
      },
      {
        title: "Interstellar",
        year: "2014",
        posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
      },
      {
        title: "Dune: Part Two",
        year: "2024",
        posterUrl: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg"
      }
    ]
  },
  music: {
    enabled: true,
    title: "Dinlediklerim",
    subtitle: "tıkla → YT Music",
    items: [
      {
        title: "Gece Sürüşü",
        meta: "YouTube Music · Çalma Listesi",
        coverUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=200&q=80",
        url: "https://music.youtube.com"
      },
      {
        title: "Loş & Analog",
        meta: "YouTube Music · Çalma Listesi",
        coverUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=200&q=80",
        url: "https://music.youtube.com"
      }
    ]
  },
  artists: {
    enabled: true,
    title: "Sanatçılar & Şarkılar",
    subtitle: "tıkla → YT Music",
    items: [
      {
        name: "The Weeknd",
        track: "After Hours",
        avatarUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=200&q=80",
        ytMusicUrl: ""
      },
      {
        name: "Daft Punk",
        track: "Veridis Quo",
        avatarUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=200&q=80",
        ytMusicUrl: ""
      },
      {
        name: "Tame Impala",
        track: "Let It Happen",
        avatarUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=200&q=80",
        ytMusicUrl: ""
      }
    ]
  }
};

window.isSupabaseConfigured = function () {
  const c = window.TFNSLN_CONFIG || {};
  return (
    typeof c.SUPABASE_URL === "string" &&
    c.SUPABASE_URL.startsWith("https://") &&
    !c.SUPABASE_URL.includes("SENIN-PROJE-ID") &&
    typeof c.SUPABASE_ANON_KEY === "string" &&
    c.SUPABASE_ANON_KEY.length > 20 &&
    !c.SUPABASE_ANON_KEY.includes("SENIN-SUPABASE")
  );
};
