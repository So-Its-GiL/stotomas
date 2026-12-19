# Sto. Tomas Health Center — React + Python (static)

Bagong version ng lumang PHP/MySQL site. **Static na siya**: walang database, walang PHP, walang server.
HTML/CSS/JS lang ang output, kaya libre i-host (Netlify, Vercel, Cloudflare Pages, GitHub Pages).

## Ano ang laman

```
frontend/          React + TypeScript (Vite). Dito ang lahat ng pages at design.
  src/pages/       Home, Shop, Stock map, Appointment, About, Login, Dashboard
  src/data/        products.json + barangays.json (gawa ng Python script)
  dist/            ✅ READY na build. I-upload mo lang 'to.
python/
  generate_data.py Gumagawa ng dummy shop data (36 products, 7 barangays ng Sto. Tomas)
  optimize_images.py Ginagawang WebP at maliit ang mga photos
  build.py         Isang command para i-build lahat
  serve.py         Local preview ng built site
source-images/     Original photos galing sa lumang site
```

## Pages

| Page | Galing sa lumang site | Bago |
|---|---|---|
| `/` Home | index.php | Bagong hero, search, stats, quick start, popular products, services, mission/vision tabs |
| `/shop` Shop | heatmap.php (medicine) | 36 dummy products, search, category chips, barangay stock filter, sort, cart, reserve for pickup |
| `/availability` Stock map | heatmap | Barangay bubble map, heatmap table, low/out-of-stock list, expiry watch |
| `/appointment` | requestapp_user.php | Mas malinis na form, confirmation na may reference number |
| `/about` | (wala dati, "#" lang) | Mission, vision, who we are, features |
| `/login` | header login modal + user_form.php | Login/Register (demo mode) |
| `/dashboard` | admin_page.php, viewproduct.php, managerequest_admin.php | KPIs, inventory table, approve/decline requests, reservations |

## Paano i-run sa computer mo

Kailangan: **Node.js 18+** at **Python 3.9+** (optional: `pip install pillow` para sa image step).

```bash
python python/build.py     # gagawa ng data, images, at frontend/dist
python python/serve.py     # buksan ang http://localhost:8000
```

Habang nag-e-edit (auto reload):

```bash
cd frontend
npm install
npm run dev
```

## Paano i-deploy (FREE)

**Cloudflare Workers (gamit mo ngayon):**
- Root directory: `frontend`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

Nasa `frontend/wrangler.jsonc` ang settings (name `stotomas`, `dist` folder, at SPA mode para gumana ang `/shop`, `/appointment` at iba pa kahit i-refresh). Huwag nang maglagay ng `_redirects` file, kasi iyon ang nagpa-fail ng deploy dati.


**Netlify drag-and-drop (pinakamadali):** pumunta sa https://app.netlify.com/drop at i-drag ang `frontend/dist` folder. Tapos na.

**Vercel:** i-push sa GitHub → New Project → Root Directory: `frontend` → Deploy. (May `vercel.json` na para gumana ang mga links.)

**GitHub Pages / Cloudflare Pages:** i-upload ang laman ng `frontend/dist`. May `404.html` na para hindi mag-404 ang `/shop` at iba pa.

## Magdagdag o mag-edit ng product

1. Buksan ang `python/generate_data.py`, i-edit ang `CATALOG` list.
2. `python python/build.py`
3. I-upload ulit ang `frontend/dist`.

## Paalala (dahil static)

- **Walang totoong login.** Kahit anong email gumagana. Email na nagsisimula sa `admin` → dashboard.
- **Ang appointments, cart at reservations ay naka-save lang sa browser** (localStorage). Hindi makikita ng ibang device.
- **Walang SMS.** Ang lumang `send.php` (Infobip) ay hindi kasama dahil kailangan ng server at API key.
- Lahat ng products, presyo at stock ay **sample data** lang.

## Photo credits

Libreng photos galing sa [Pexels](https://www.pexels.com/license/) (free kahit commercial, hindi required ang credit pero maganda kung meron):
- `staff` (blood pressure): pexels.com/photo/7659573
- `team` (nurse at doctor): pexels.com/photo/6129657
- `nurse` (About page): pexels.com/photo/4173251
- `login` (Login page): pexels.com/photo/7579831
- `hero` at `banner`: galing sa lumang site
