# AI Test Generator & Smart Tutor — Backend API

O‘zbek tilidagi EdTech ilova uchun matn/mavzu hamda yuklangan o‘quv fayllari (`.pdf`, `.txt`, `.docx`, `.md`) asosida aqlli test savollari, maslahatlar (`hint`) va tushuntirishlar (`explanation`) yaratuvchi Express.js backend API.

## Imkoniyatlar

- **`GET /api/health`** — server holatini tekshirish (`{ "status": "ok" }`).
- **`POST /api/generate-test`** — `multipart/form-data` (fayl + matn) yoki `application/json` qabul qiladi:
  - `.pdf` (`pdf-parse`), `.docx` (`mammoth`), `.txt` va `.md` fayllardan matn ajratib oladi.
  - Matnni xavfsiz qisqartiradi (`MAX_EXTRACTED_CHARS`, default `12000` belgi).
  - `GEMINI_API_KEY` (yoki ixtiyoriy `OPENAI_API_KEY`) mavjud bo‘lsa LLM orqali qat’iy JSON schema asosida o‘zbekcha savollar tuzadi.
  - Kalit bo‘lmasa, skanerlangan PDF bo‘lsa yoki tashqi AI so‘rovi xato bersa — avtomatik tarzda o‘zbekcha **fallback generator**ga o‘tadi (100% barqaror demo).
- **`POST /api/hint-or-explain`** — berilgan savol bo‘yicha `"hint"` (maslahat) yoki `"explanation"` (tushuntirish) qaytaradi.
- **Xavfsizlik va validatsiya**:
  - Fayl formati (`.pdf`, `.txt`, `.docx`, `.md`) va maksimal hajm (`MAX_FILE_SIZE_MB=10`) tekshiriladi.
  - CORS frontend `FormData` va JSON so‘rovlari uchun yoqilgan.

## O‘rnatish va ishga tushirish

1. Kutubxonalarni o‘rnatish:

```bash
npm install
```

2. `.env` faylini sozlash (`.env.example` dan nusxa oling):

```bash
cp .env.example .env
```

`.env` ichida `GEMINI_API_KEY` ni kiriting (agar bo‘sh qoldirilsa ham tizim fallback rejimida to‘liq ishlaydi).

3. Serverni ishga tushirish:

```bash
# Development (nodemon)
npm run dev

# Production
npm start
```

Server sukut bo‘yicha `http://localhost:3003` manzilida ishga tushadi.

## `curl` orqali test qilish

### 1. Health check

```bash
curl http://localhost:3003/api/health
```

### 2. JSON orqali test yaratish

```bash
curl -X POST http://localhost:3003/api/generate-test \
  -H "Content-Type: application/json" \
  -d '{
    "topic_or_notes": "Python dasturlash tilida list o'\''zgaruvchan ro'\''yxat, tuple esa o'\''zgarmas kortejdir. Funksiyalar def kalit so'\''zi bilan yoziladi.",
    "count": 3,
    "difficulty": "Oson"
  }'
```

### 3. Fayl yuklash (`multipart/form-data`) bilan test yaratish

```bash
curl -X POST http://localhost:3003/api/generate-test \
  -F "file=@./konspekt.pdf" \
  -F "topic_or_notes=Asosiy tushunchalar bo'yicha test" \
  -F "count=5" \
  -F "difficulty=O‘rta"
```

### 4. Maslahat yoki tushuntirish olish

```bash
curl -X POST http://localhost:3003/api/hint-or-explain \
  -H "Content-Type: application/json" \
  -d '{
    "question": "Pythonda o'\''zgarmas ro'\''yxat turi qaysi?",
    "selected_option": "list",
    "correct_option": "tuple",
    "mode": "explanation"
  }'
```

## Deploy (Vercel / Render)

- **Vercel**: `vercel.json` tayyor (`@vercel/node` bilan `index.js` ga yo‘naltirilgan). Environment variables bo‘limida `GEMINI_API_KEY` ni qo‘shing.
- **Render**: Build command `npm install`, Start command `npm start`.
