# AI Test Generator & Smart Tutor (Hakaton Fullstack Loyiha)

Ushbu papka **frontend** (`frond-end/`) va **backend** (`backend1/`) qismlarini birlashtirgan to‘liq ishlaydigan EdTech veb-ilova hisoblanadi.

## Tuzilish

- `frond-end/` — React + Vite + Tailwind CSS v3 interfeysi (fayl yuklash, mavzu kiritish, interaktiv test, maslahat, tyutor izohi va natijalar paneli).
- `backend1/` — Express.js API (`.pdf`, `.docx`, `.txt`, `.md` fayllardan matn ajratish, Gemini / OpenAI integratsiyasi, o‘zbekcha fallback generator, va `frond-end/dist` ni to‘g‘ridan-to‘g‘ri uzatish).

## Tezkor ishga tushirish

1. Frontendni build qilish (allaqachon qilingan bo‘lsa shart emas):

```bash
npm run build
```

2. Yagona fullstack serverni ishga tushirish:

```bash
npm start
```

Shundan so‘ng brauzerda **http://localhost:3003** manzilini oching — ham UI, ham `/api/*` endpointlar bitta serverdan ishlaydi.

### Development rejimi (alohida dev serverlar)

- Terminal 1: `npm run dev:backend` (`http://localhost:3003`)
- Terminal 2: `npm run dev:frontend` (`http://localhost:5173`, `/api` avtomatik backendga proxy qilinadi)
