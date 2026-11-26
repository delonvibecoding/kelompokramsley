# RAMSLEY — Website Portofolio Tim

Website portofolio statis multi-page untuk tim bidang Teknologi Informasi **RAMSLEY**. Dibangun murni menggunakan **HTML5**, **CSS3**, dan **JavaScript vanilla (ES6+)** tanpa framework, backend, atau proses build.

## Struktur Folder

```text
RAMSLEY/
├── index.html
├── about.html
├── team.html
├── projects.html
├── contact.html
├── project-detail/
│   ├── project-1.html
│   └── project-2.html
├── assets/
│   └── images/
│       └── projects/
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
├── js/
│   ├── main.js
│   ├── navigation.js
│   ├── team.js
│   ├── projects.js
│   └── contact.js
└── README.md
```

## Cara Menjalankan Secara Lokal

1. **Langsung di browser:** Buka file `index.html` dengan klik ganda atau seret ke browser.
2. **Dengan server lokal (disarankan):**
   - Python: `python -m http.server 8080` lalu buka `http://localhost:8080`
   - Node.js: `npx serve .`

## Cara Memperbarui Data Anggota & Proyek

- **Data Anggota:** Edit array `teamMembers` di `js/team.js`. Jika properti `image` dikosongkan, website otomatis menampilkan avatar inisial yang rapi.
- **Data Proyek:** Edit array `projects` di `js/projects.js`. Sesuaikan `category`, `technologies`, `image`, dan `detailUrl`.
- **Studi Kasus:** Edit halaman di `project-detail/project-1.html` dan `project-detail/project-2.html` (atau duplikat file untuk proyek baru).
- **Kontak & Cerita Tim:** Perbarui informasi kontak di `contact.html` dan cerita terbentuknya tim di `about.html`.

## Publikasi Website Statis

Karena seluruh path menggunakan **path relatif** dan tidak memerlukan build step, folder ini dapat langsung dipublikasikan ke:
- **GitHub Pages**
- **Netlify** (drag & drop folder)
- **Vercel** / **Cloudflare Pages**
