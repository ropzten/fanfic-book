# Katalog Fanfic GL

Situs statis GitHub Pages untuk katalog fanfic GL.

URL: https://ropzten.github.io/fanfic-book/

Beranda memakai gaya katalog dalam yang berwarna dan menautkan setiap kelompok fanfic. Katalog 52shuku dan daftar arsip putih tidak disertakan.

Setiap halaman HTML memakai `<meta name="robots" content="noindex, nofollow">`. `public/robots.txt` berisi:

```
User-agent: *
Disallow: /
```

## Pengembangan

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

Base path situs ini adalah `/fanfic-book/`. Untuk pratinjau lokal di root, set `BASE_PATH=/`.
