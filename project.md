# Project — website-ts

Portfolio fullstack TypeScript milik Ricky Chen.

| Aspek    | Detail                                                           |
| -------- | ---------------------------------------------------------------- |
| Halaman  | Home, Projects, Project detail, Resume                           |
| Frontend | React 19, React Router 7, CSS Modules, Framer Motion (CRACO)     |
| Backend  | Express 5, Mongoose, MongoDB: form kontak dan chatbot Kobi       |
| Konten   | Statis di `src/data/profile.ts` (tanpa database)                 |
| Tema     | Paper & Ink — hitam, putih, abu (`src/styles/design-tokens.css`) |

## Struktur

```
src/
├── components/   # ui, layout, domain, motion, chat
├── config/       # projectMedia.ts, site-defaults.ts
├── data/         # profile.ts, home.ts
├── views/        # pages dan sections
└── hooks, contexts, services, models, styles
backend/src/
├── routes/       # /api/contact, /api/chat
├── controllers/
├── services/     # chatbot
├── middleware/   # sanitize, rate limit
└── main.ts
```

## Menjalankan

```bash
cp config/env.example .env   # sesuaikan MONGODB_URI dan PORT
npm install --legacy-peer-deps
npm run dev                  # frontend :3000 + backend :4000
npm run lint
npm run test:ci
npm run build:all
```

## Pesan dari form kontak

Pesan disimpan di MongoDB (koleksi `contactmessages`) dan dikirim ke email bila `SMTP_USER` dan `SMTP_PASS` terisi (lihat `config/env.example`).

Panduan deploy ada di [docs/](./docs/).
