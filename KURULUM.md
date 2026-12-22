# tfnsln — 5 Dakikada Canlıya Alma Rehberi

Bu klasör hiçbir derleme (`npm install` / build) gerektirmeden doğrudan **Supabase + Vercel** üzerinde çalışacak şekilde hazırlandı.

## Dosya Yapısı
- `index.html` — Ana tanıtım sayfası (`tfnsln.tr`)
- `studio.html` — Kullanıcıların vitrinlerini düzenleyip yayınladığı stüdyo (`tfnsln.tr/studio`)
- `viewer.html` — Ziyaretçi vitrini (`tfnsln.tr/kullanici`)
- `viewer.css` & `viewer.js` — Ortak vitrin görünüm motoru
- `config.js` — Supabase bağlantı ayarları ve varsayılan taslak
- `supabase-schema.sql` — Veritabanı tablosu, güvenlik kuralları ve fotoğraf depolama ayarları
- `api/profile.js` & `vercel.json` — Kısa link (`/kullanici`) yönlendirmesi ve WhatsApp/Instagram DM için dinamik link önizlemesi (`og:*`)

---

## Adım 1: Supabase Kurulumu (Ücretsiz)
1. [supabase.com](https://supabase.com) üzerinden ücretsiz bir proje oluştur.
2. Sol menüden **SQL Editor**'e gir, [supabase-schema.sql](supabase-schema.sql) dosyasının içindeki tüm kodu yapıştırıp **Run** butonuna bas.
3. Sol menüden **Authentication -> Providers -> Email** bölümünde testleri hızlandırmak istersen *"Confirm email"* ayarını kapatabilirsin (böylece kayıt olan kişi e-posta onayı beklemeden anında yayınlar).
4. Sol menüden **Project Settings -> API** sayfasından:
   - `Project URL`
   - `anon` `public` key
   bilgilerini kopyala ve [config.js](config.js) dosyasındaki yerlerine yapıştır.

## Adım 2: Vercel ile Yayına Alma (Ücretsiz)
1. Bu klasörü GitHub'da bir repoya yükle.
2. [vercel.com](https://vercel.com) hesabınla **Add New Project** diyerek repoyu seç ve **Deploy**'a bas (Framework Preset: *Other*, Build Command: *boş*).
3. Vercel projesi açıldığında kısa linkler (`siteadin.vercel.app/tufan` ve `siteadin.vercel.app/studio`) anında çalışır.
4. Kendi alan adını (`tfnsln.tr`) bağlamak için Vercel **Settings -> Domains** kısmından domaini ekleyip DNS kayıtlarını yönlendir.

## Adım 3: Bir Kullanıcıyı Pro Yapma (150 TL Onay)
Güvenlik gereği hiç kimse tarayıcıdan kendini Pro yapamaz. Ödeme geldiğinde:
1. Supabase **Table Editor -> profiles** tablosunu aç.
2. Kullanıcının satırında `is_pro` sütununu **`true`** yap.
3. Sayfasının altındaki *"tfnsln ile oluşturuldu"* imzası anında kalkar.
