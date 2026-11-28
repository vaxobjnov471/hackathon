# AI Test Generator & Smart Tutor (O‘zbekcha EdTech MVP)

Mavzu yoki o‘quv konspekti asosida aqlli testlar, maslahatlar (hint) va darhol tushuntirishlar beruvchi zamonaviy EdTech veb-ilovasi.

## Xususiyatlar

- **O‘zbek tilidagi to‘liq interfeys**: barcha tugmalar, yorliqlar, namunaviy mavzular va tushuntirishlar tabiiy o‘zbek tilida.
- **Tayyor jonli demo rejim**: API kalitsiz ham darhol ishlaydi (`Python asoslari`, `O‘zbekiston tarixi`, `Biologiya: Hujayra` hamda ixtiyoriy kiritilgan matnlar bo‘yicha test yaratish).
- **Aqlli tyutor funksiyalari**:
  - Javob berishdan oldin **Maslahat so‘rash** (Hint) tugmasi.
  - Variant tanlanganda darhol to‘g‘ri/noto‘g‘ri vizual qayta aloqa va batafsil **Tushuntirish**.
  - **Bittalab** yoki **Ro‘yxat** ko‘rinishida ishlash imkoniyati.
  - Yakuniy ball, statistika va **Qayta boshlash** tugmasi.

## Ishga tushirish

```bash
npm install
npm run dev
```

## Production build va Vercel

```bash
npm run build
```

Loyiha Vite + React + Tailwind CSS asosida qurilgan va `vercel.json` bilan birga Vercel'ga to‘g‘ridan-to‘g‘ri deploy qilishga tayyor.
