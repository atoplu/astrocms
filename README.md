# Kurumsal Sanayi / Makine Tanıtım Sitesi (Astro SSG + Sveltia CMS)

Veritabanı gerektirmeyen, tamamen statik (SSG) ve yüksek performanslı kurumsal sanayi/makine web sitesi ve Git tabanlı içerik yönetim platformu. **Cloudflare Pages** üzerinde barındırılmak üzere yapılandırılmıştır.

## Teknoloji Yığını
- **Framework:** Astro (static output mode, düz JavaScript)
- **Stil:** Tailwind CSS v4 + `@tailwindcss/typography`
- **İkonlar:** Lucide Icons (`lucide-astro`)
- **CMS:** Sveltia CMS (`/admin` rotasında, Türkçe arayüz, görsel yükleme destekli)
- **Hosting:** Cloudflare Pages (`public/_headers` güvenlik ve önbellek kuralları dahil)

## Proje Yapısı
```text
├── public/
│   ├── admin/
│   │   └── config.yml       # CMS koleksiyon ve alan tanımları
│   ├── uploads/             # CMS üzerinden yüklenen görseller ve medya
│   ├── _headers             # Cloudflare Pages güvenlik & cache başlıkları
│   └── _redirects           # Cloudflare Pages yönlendirme kuralları
├── src/
│   ├── components/          # TopBar, Header, Footer, ProductCard, ProjectCard, DynamicIcon
│   ├── content/
│   │   ├── settings/        # general.json, home.json, navigation.json
│   │   ├── products/        # Ürün / makine kataloğu (.md)
│   │   ├── projects/        # Referans projeler / galeri (.md)
│   │   └── pages/           # Sınırsız özel (custom) sayfalar (.md)
│   ├── layouts/             # BaseLayout.astro (dinamik CSS renk değişkenleri)
│   ├── lib/                 # settings.js yardımcı fonksiyonları
│   ├── pages/
│   │   ├── admin/
│   │   │   └── index.astro  # Sveltia CMS arayüz rotası (/admin)
│   │   └── ...              # index, urunler, projeler, [...slug], 404
│   ├── styles/              # global.css (Tailwind v4 + tema değişkenleri)
│   └── content.config.js    # Astro Content Layer koleksiyon şemaları
├── astro.config.mjs
├── jsconfig.json
└── wrangler.jsonc
```

## Yerel Geliştirme
```bash
npm install
npm run dev      # Geliştirme sunucusu (http://localhost:4321)
npm run build    # Statik üretim derlemesi (dist/ klasörüne)
npm run preview  # Derlenen siteyi yerel olarak önizleme
```

> **Not:** Node.js 22 (`.node-version`) gereklidir.

## Cloudflare Yayınlama (Deploy)
1. Projeyi bir GitHub (veya GitLab) deposuna gönderin.
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Connect to Git** adımını izleyin.

### Seçenek A: Cloudflare Workers Static Assets (Önerilen / `npx wrangler deploy`)
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- `wrangler.jsonc` içindeki `assets.directory: "./dist"` ve `not_found_handling: "404-page"` ayarları otomatik olarak kullanılır.

### Seçenek B: Klasik Cloudflare Pages
- **Framework preset:** `Astro`
- **Build command:** `npm run build`
- **Build output directory:** `dist` (veya deploy komutu olarak `npx wrangler pages deploy dist`)
- **NODE_VERSION:** `22` (otomatik olarak `.node-version` dosyasından okunur)

## Sveltia CMS (`/admin`) Kurulumu
1. `public/admin/config.yml` dosyasındaki `repo: KULLANICI_ADI/REPO_ADI`, `site_url` ve `display_url` alanlarını kendi bilgilerinizle güncelleyin.
2. **Yerel kullanım:** `npm run dev` çalıştırırken `http://localhost:4321/admin` adresinden **"Work with Local Repository"** seçeneğiyle doğrudan proje klasöründeki içerikleri düzenleyebilirsiniz.
3. **Canlı ortam (GitHub OAuth):** Cloudflare Workers üzerinde [sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth) proxy servisini kurun ve `config.yml` içindeki `base_url` satırını açıp Worker adresinizi yazın.
