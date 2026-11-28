function extractSentencesAndKeywords(rawText) {
  const cleaned = (rawText || '').replace(/\s+/g, ' ').trim();
  const sentences = cleaned
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 25);

  const words = cleaned
    .replace(/[^\p{L}\p{N}\s'’‘-]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 5);

  const uniqueKeywords = [...new Set(words)].slice(0, 15);
  const firstHeading =
    cleaned.split(/[.!?\n:–—-]/)[0]?.trim().slice(0, 60) || 'Taqdim etilgan o‘quv materiali';

  return { cleaned, sentences, uniqueKeywords, firstHeading };
}

function buildSourceSummary({ combinedText, fileInfo, topicText }) {
  if (fileInfo?.hasFile && fileInfo.isScannedOrEmpty && !topicText) {
    return `Yuklangan "${fileInfo.fileName}" faylidan matn ajratib olib bo‘lmadi (ehtimol u skaner qilingan rasm-PDF yoki bo‘sh fayl). Demo uzluksiz ishlashi uchun umumiy o‘quv metodikasi asosida namunaviy testlar tayyorlandi. Aniqroq savollar uchun matnli fayl yoki qisqacha konspekt qo‘shing.`;
  }

  const { sentences, uniqueKeywords, firstHeading } = extractSentencesAndKeywords(combinedText);
  const keywordsPreview = uniqueKeywords.slice(0, 4).join(', ');

  if (fileInfo?.hasFile) {
    const sampleSentence = sentences[0]
      ? sentences[0].slice(0, 140) + (sentences[0].length > 140 ? '...' : '')
      : firstHeading;
    return `Yuklangan "${fileInfo.fileName}" faylidan jami ${fileInfo.originalLength} ta belgilik o‘quv matni ajratib olindi. Materialda asosan "${firstHeading}" yo‘nalishi hamda ${keywordsPreview || 'asosiy nazariy tushunchalar'} yoritilgan. Asosiy mazmun: ${sampleSentence}`;
  }

  return `Kiritilgan "${firstHeading}" mavzusi va o‘quv qaydlarining asosiy mazmuni tahlil qilindi. Unda ${keywordsPreview || 'tayanch tushunchalar va amaliy jihatlar'} bo‘yicha muhim ma’lumotlar jamlangan. Quyidagi test savollari shu materialni mustahkamlashga qaratilgan.`;
}

function generateFallbackTest({ combinedText, topicText, fileInfo, count, difficulty }) {
  const effectiveText =
    combinedText && combinedText.trim().length >= 20
      ? combinedText
      : topicText || fileInfo?.fileName || 'O‘quv materiali';

  const { sentences, uniqueKeywords, firstHeading } = extractSentencesAndKeywords(effectiveText);
  const mainTopic = firstHeading.length > 3 ? firstHeading : 'O‘quv mavzusi';
  const kw1 = uniqueKeywords[0] || 'asosiy tushuncha';
  const kw2 = uniqueKeywords[1] || 'tizimli yondashuv';
  const kw3 = uniqueKeywords[2] || 'amaliy tahlil';

  const sourceSummary = buildSourceSummary({
    combinedText: effectiveText,
    fileInfo,
    topicText,
  });

  const pool = [];

  // Build fill-in-the-blank style comprehension questions directly from extracted sentences
  sentences.slice(0, 5).forEach((sentence, idx) => {
    const tokens = sentence
      .replace(/[^\p{L}\p{N}\s'’‘-]/gu, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 5);

    if (tokens.length < 3) return;
    const answerWord = tokens[Math.min(2, tokens.length - 1)];
    const masked = sentence.replace(answerWord, '_______');
    if (masked === sentence) return;

    const distractors = [
      uniqueKeywords[(idx + 4) % Math.max(uniqueKeywords.length, 1)] || 'ixtiyoriy jarayon',
      'tasodifiy ko‘rsatkich',
      'umumiy cheklov',
    ].map((d) => (d.toLowerCase() === answerWord.toLowerCase() ? `${d} usuli` : d));

    const correctIndex = idx % 4;
    const options = [...distractors];
    options.splice(correctIndex, 0, answerWord);

    pool.push({
      id: pool.length + 1,
      question: `Matn mazmuniga ko‘ra bo‘sh qoldirilgan o‘ringa qaysi so‘z yoki atama mos keladi?\n"${masked}"`,
      options: options.slice(0, 4),
      correct_index: correctIndex,
      hint: `Bu atama "${answerWord.slice(0, 2)}..." harflari bilan boshlanadi va gapning asosiy mazmunini to‘ldiradi.`,
      explanation: `To‘g‘ri javob — "${answerWord}". Taqdim etilgan matnning asl jumlasida aynan shu atama fikrni mantiqan to‘liq ifodalaydi; qolgan variantlar kontekstga mos kelmaydi.`,
    });
  });

  const templateQuestions = [
    {
      question: `"${mainTopic}" mavzusini ${difficulty.toLowerCase()} darajada o‘zlashtirishda birinchi navbatda nimaga tayangan ma’qul?`,
      options: [
        `Asosiy tayanch tushunchalar (${kw1}, ${kw2}) o‘rtasidagi bog‘liqlikni tushunishga`,
        'Matnni ma’nosiga e’tibor bermasdan shunchaki yodlab olishga',
        'Mavzuga aloqador bo‘lmagan ikkilamchi tafsilotlarga',
        'Atamalarni kontekstdan uzilgan holda qo‘llashga',
      ],
      correct_index: 0,
      hint: 'Samarali o‘rganishda yuzaki yodlashdan ko‘ra mantiqiy bog‘liqlikni anglash muhim.',
      explanation: `"${mainTopic}" bo‘yicha mustahkam bilim olish uchun avvalo "${kw1}" va "${kw2}" tushunchalarining o‘zaro aloqasini anglash kerak. Shunchaki yodlash amaliy topshiriqlarda xatolikka sabab bo‘ladi.`,
    },
    {
      question: `Taqdim etilgan materialda "${kw1}" tushunchasining asosiy roli nimadan iborat?`,
      options: [
        'U faqat yakuniy nazoratda uchraydigan istisno holatdir',
        `Mavzuning tayanch elementi sifatida "${kw2}" bilan uzviy bog‘liq`,
        'Mavzuning umumiy mazmuniga ta’sir qilmaydi',
        'Faqat nazariy cheklov sifatida keltiriladi',
      ],
      correct_index: 1,
      hint: `Materialdagi "${kw1}" va "${kw2}" atamalarining birgalikda qo‘llanishiga e’tibor bering.`,
      explanation: `Matnda "${kw1}" asosiy tayanch tushunchalardan biri sifatida qatnashadi va "${kw2}" mexanizmini tushunishda kalit vazifasini bajaradi.`,
    },
    {
      question: `"${mainTopic}" bo‘yicha bilimlarni uzoq muddat eslab qolish uchun eng samarali usul qaysi?`,
      options: [
        'Konspektni bir marta tez ko‘rib chiqib, mashq qilmaslik',
        `${kw1} va ${kw3} tushunchalarini misollar orqali testda sinab ko‘rish`,
        'Murakkab qismlarni tushunmasdan o‘tkazib yuborish',
        'Faqat tayyor javoblarni belgilab ketish',
      ],
      correct_index: 1,
      hint: 'O‘zini test qilish va xatolarni tahlil qilish (active recall) eng yuqori natija beradi.',
      explanation: `Faol eslab qolish — ya’ni "${kw1}" va "${kw3}" bo‘yicha savollarga javob berib, tushuntirishlarni tahlil qilish bilimni mustahkamlashning eng samarali usulidir.`,
    },
    {
      question: `"${mainTopic}" materialini tahlil qilishda qaysi xato ko‘p uchraydi?`,
      options: [
        'Asosiy ta’riflarni amaliy misollar bilan tekshirish',
        `Kontekstni inobatga olmasdan "${kw1}" haqida yuzaki xulosa chiqarish`,
        'Sabab va oqibat aloqalarini bosqichma-bosqich ko‘rish',
        'Noto‘g‘ri javoblarning tushuntirishini o‘qish',
      ],
      correct_index: 1,
      hint: 'Ko‘pchilik o‘quvchilar atamani umumiy matndan ajratib olib noto‘g‘ri talqin qiladi.',
      explanation: `Eng keng tarqalgan xato — "${kw1}" tushunchasini kontekstdan uzib baholashdir. Har bir fakt materialning umumiy mantig‘i bilan birga ko‘rilishi zarur.`,
    },
    {
      question: `O‘rganilgan "${mainTopic}" mavzusini boshqa bir talabaga tushuntirganda qaysi tartib eng tushunarli bo‘ladi?`,
      options: [
        'Avval murakkab istisnolarni aytib, asosiy ta’rifni oxiriga qoldirish',
        `Asosiy g‘oya ("${kw1}") → ishlash mantig‘i → aniq misol ketma-ketligida`,
        'Izohsiz faqat atamalar ro‘yxatini o‘qib berish',
        'Hech qanday misol keltirmaslik',
      ],
      correct_index: 1,
      hint: 'Soddadan murakkabga va ta’rifdan misolga o‘tish eng yaxshi didaktik usuldir.',
      explanation: `Avval "${kw1}" ning sodda ta’rifini berish, so‘ng uning ishlash prinsipini tushuntirish va amaliy misol ko‘rsatish tinglovchiga mavzuni tez anglashga yordam beradi.`,
    },
    {
      question: `"${mainTopic}" bo‘yicha ${difficulty.toLowerCase()} darajadagi savolni yechayotganda ikki variant orasida ikkilansangiz nima qilish foydali?`,
      options: [
        'Tasodifiy birini belgilab ketish',
        'Maslahat (Hint) olib, kalit so‘zlar orqali variantlarni solishtirish',
        'Savolni o‘qimasdan keyingi bosqichga o‘tish',
        'Matn mazmuniga zid variantni tanlash',
      ],
      correct_index: 1,
      hint: 'Aqlli tyutorning maslahati sizga to‘g‘ri yo‘nalishni eslatib yuboradi.',
      explanation: `Tasodifiy tanlov o‘rniga maslahatdan foydalanib, variantlarni "${kw2}" nuqtai nazaridan taqqoslash to‘g‘ri javobni ongli ravishda topishga olib keladi.`,
    },
    {
      question: `Agar "${mainTopic}" doirasida "${kw2}" sharti o‘zgarsa, tahlilda qanday yo‘l tutish kerak?`,
      options: [
        'U bilan bog‘liq xulosalarni yangi shart asosida qayta tekshirish',
        'O‘zgarishga e’tibor bermay eski javobni saqlab qolish',
        'Mavzuni o‘rganishni to‘xtatish',
        'Faqat atama nomini almashtirish',
      ],
      correct_index: 0,
      hint: 'Bir omil o‘zgarganda, u bilan bog‘liq natijalar ham qayta baholanadi.',
      explanation: `Har qanday tizimli materialda "${kw2}" kabi muhim omil o‘zgarsa, qolgan qismlarga ta’sirini qayta ko‘rib chiqish to‘g‘ri xulosa chiqarishning shartidir.`,
    },
    {
      question: `"${mainTopic}" mavzusini chuqur tushungan o‘quvchini qanday aniqlash mumkin?`,
      options: [
        `U "${kw1}" va "${kw3}" bilimlarini yangi amaliy vaziyatlarda ham to‘g‘ri qo‘llay oladi`,
        'U faqat bitta tayyor savolning javob harfini eslab qolgan',
        'U nima uchun javob to‘g‘riligini izohlay olmaydi',
        'U faqat sarlavhani biladi',
      ],
      correct_index: 0,
      hint: 'Haqiqiy bilim notanish sharoitda ham ishlaydi va izohlab beriladi.',
      explanation: `Bilimni chuqur o‘zlashtirishning belgisi — uni yangi vaziyatlarda qo‘llash va har bir qarorning sababini tushuntirib bera olishdir.`,
    },
    {
      question: `Nima uchun "${mainTopic}" testida noto‘g‘ri javob berilganidan so‘ng darhol tushuntirishni o‘qish muhim?`,
      options: [
        'Xato tushuncha xotirada o‘rnashib qolmasdan darhol to‘g‘rilanadi',
        'Bu faqat ekranni to‘ldirish uchun xizmat qiladi',
        'Keyingi savollarni yashirib qo‘yish uchun',
        'Hech qanday foydasi yo‘q',
      ],
      correct_index: 0,
      hint: 'Darhol qayta aloqa (immediate feedback) xatoni tez tuzatishga yordam beradi.',
      explanation: `Xato qilingan zahoti tushuntirishni o‘qish miyadagi noto‘g‘ri bog‘lanishni darhol tuzatadi va keyingi shunga o‘xshash savollarda to‘g‘ri javob berish ehtimolini oshiradi.`,
    },
    {
      question: `"${mainTopic}" bo‘yicha o‘zlashtirish sifatini xolis tekshirish uchun test qanday tuzilishi kerak?`,
      options: [
        'Asosiy tushunchalar, mantiqiy tahlil va amaliy qo‘llash savollarini qamrab olishi kerak',
        'Faqat bir xil javobli savollardan iborat bo‘lishi kerak',
        'Matnga mutlaqo aloqasiz bo‘lishi kerak',
        'Hech qanday izohsiz tuzilishi kerak',
      ],
      correct_index: 0,
      hint: 'Yaxshi test ham nazariyani, ham amaliy tahlilni tekshiradi.',
      explanation: `Sifatli o‘quv testi materialdagi asosiy tushunchalarni, ularning o‘zaro bog‘liqligini va amaliy qo‘llanilishini muvozanatli tarzda baholashi lozim.`,
    },
  ];

  const merged = [...pool, ...templateQuestions].slice(0, count).map((item, idx) => ({
    id: idx + 1,
    question: item.question,
    options: item.options,
    correct_index: item.correct_index,
    explanation: item.explanation,
    hint: item.hint,
  }));

  return {
    source_summary: sourceSummary,
    questions: merged,
  };
}

function generateFallbackHintOrExplain({ question, selected_option, correct_option, mode }) {
  if (mode === 'hint') {
    return `Savoldagi asosiy kalit so‘zlarga e’tibor bering: "${question.slice(0, 90)}${question.length > 90 ? '...' : ''}". Avval mantiqan mos kelmaydigan ikkita variantni chiqarib tashlab, qolganlarini mavzudagi asosiy qoida bilan solishtiring.`;
  }

  const hasSelected = Boolean(selected_option && String(selected_option).trim());
  const hasCorrect = Boolean(correct_option && String(correct_option).trim());

  if (hasSelected && hasCorrect && selected_option.trim() === correct_option.trim()) {
    return `Barakalla! Siz tanlagan "${correct_option}" javobi to‘g‘ri, chunki u savolda so‘ralgan asosiy tushuncha va material mantig‘iga to‘liq mos keladi.`;
  }

  if (hasSelected && hasCorrect) {
    return `Siz "${selected_option}" variantini tanladingiz, biroq to‘g‘ri javob — "${correct_option}". Ko‘p hollarda chalg‘ituvchi variant qisman o‘xshash ko‘rinadi, ammo "${correct_option}" savol shartiga aniq va to‘liq javob beradi.`;
  }

  if (hasCorrect) {
    return `To‘g‘ri javob — "${correct_option}". Bu variant savolning asosiy mazmunini aniq ifodalaydi va materialdagi qoidaga mos keladi.`;
  }

  return 'Ushbu savolda asosiy ta’rif va sabab-oqibat bog‘liqligiga tayaning. Qaysi variant savoldagi shartni to‘liq qanoatlantirsa, o‘sha variant to‘g‘ri hisoblanadi.';
}

module.exports = {
  generateFallbackTest,
  generateFallbackHintOrExplain,
};
