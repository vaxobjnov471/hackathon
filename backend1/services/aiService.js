const { GoogleGenAI } = require('@google/genai');
const { sanitizeQuizPayload } = require('../utils/validateQuiz');
const {
  generateFallbackTest,
  generateFallbackHintOrExplain,
} = require('./fallbackGenerator');

const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';
const AI_TIMEOUT_MS = Number(process.env.AI_TIMEOUT_MS) || 22000;

const QUIZ_JSON_SCHEMA = {
  type: 'object',
  properties: {
    source_summary: {
      type: 'string',
      description:
        '2-3 sentences in natural Uzbek summarizing what was detected in the uploaded file or text.',
    },
    questions: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          question: { type: 'string' },
          options: {
            type: 'array',
            items: { type: 'string' },
            minItems: 4,
            maxItems: 4,
          },
          correct_index: { type: 'integer', minimum: 0, maximum: 3 },
          explanation: { type: 'string' },
          hint: { type: 'string' },
        },
        required: ['id', 'question', 'options', 'correct_index', 'explanation', 'hint'],
      },
    },
  },
  required: ['source_summary', 'questions'],
};

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('AI request timed out')), ms)
    ),
  ]);
}

function buildQuizPrompt({ combinedText, count, difficulty, fileName }) {
  return `
Siz o‘zbek tilida dars beruvchi aqlli EdTech test generatori va tyutorsiz.
Quyidagi o‘quv materiali${fileName ? ` ("${fileName}" faylidan olingan)` : ''} asosida qat’iy ravishda FAQAT shu materialga tayangan holda ${count} ta test savolini tuzing.

Talablar:
1. Barcha matnlar (source_summary, savollar, 4 ta variant, tushuntirish va maslahat) tabiiy, ravon va savodli O‘ZBEK tilida bo‘lsin.
2. Qiyinlik darajasi: "${difficulty}".
   - "Oson": asosiy ta’riflar va bevosita faktlar.
   - "O‘rta": tushunish, taqqoslash va amaliy qo‘llash.
   - "Qiyin": chuqur tahlil, sabab-oqibat va nozik farqlar.
3. Har bir savol uchun aniq 4 ta variant (A, B, C, D ma’nosida, lekin matn boshiga "A) " qo‘shmasdan toza variant matni yozing) va bitta to‘g‘ri javob indeksi (0 dan 3 gacha) bering.
4. "explanation": nega to‘g‘ri javob to‘g‘riligini va o‘quvchilar ko‘p adashadigan noto‘g‘ri variant nega xato ekanini o‘zbek tilida aniq tushuntiring.
5. "hint": javobni to‘g‘ridan-to‘g‘ri aytib qo‘ymasdan, to‘g‘ri yo‘nalish beruvchi qisqa maslahat yozing.
6. "source_summary": yuklangan fayl yoki matnda nimalar aniqlangani haqida o‘zbek tilida 2–3 gaplik qisqa xulosa yozing.
7. Javob faqat belgilangan JSON formatida bo‘lsin.

O‘QUV MATERIALI:
"""
${combinedText}
"""
`.trim();
}

async function callGeminiForQuiz({ combinedText, count, difficulty, fileName }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const client = new GoogleGenAI({ apiKey });
  const prompt = buildQuizPrompt({ combinedText, count, difficulty, fileName });

  const interaction = await withTimeout(
    client.interactions.create({
      model: GEMINI_MODEL,
      input: prompt,
      system_instruction:
        'You are an expert Uzbek EdTech quiz generator. Always respond strictly in valid JSON matching the schema.',
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: QUIZ_JSON_SCHEMA,
      },
    }),
    AI_TIMEOUT_MS
  );

  return interaction?.output_text || null;
}

async function callOpenAIForQuiz({ combinedText, count, difficulty, fileName }) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), AI_TIMEOUT_MS);

  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        temperature: 0.4,
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content:
              'You are an expert Uzbek EdTech quiz generator. Return valid JSON with keys: "source_summary" (string) and "questions" (array of {id, question, options[4], correct_index, explanation, hint}).',
          },
          {
            role: 'user',
            content: buildQuizPrompt({ combinedText, count, difficulty, fileName }),
          },
        ],
      }),
    });

    if (!res.ok) {
      throw new Error(`OpenAI API status ${res.status}`);
    }

    const json = await res.json();
    return json?.choices?.[0]?.message?.content || null;
  } finally {
    clearTimeout(timer);
  }
}

async function generateQuizWithAI({ combinedText, topicText, fileInfo, count, difficulty }) {
  const canUseAI =
    Boolean(process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY) &&
    combinedText.trim().length >= 20;

  const fallbackResult = () => {
    const fb = generateFallbackTest({
      combinedText,
      topicText,
      fileInfo,
      count,
      difficulty,
    });
    return {
      source_summary: fb.source_summary,
      difficulty,
      count: fb.questions.length,
      provider: 'fallback',
      fallback_used: true,
      questions: fb.questions,
    };
  };

  if (!canUseAI) {
    return fallbackResult();
  }

  const fallbackSummary =
    fileInfo?.hasFile
      ? `"${fileInfo.fileName}" faylidagi o‘quv materiali tahlil qilindi va asosiy tushunchalar bo‘yicha test savollari tuzildi.`
      : 'Kiritilgan mavzu va o‘quv qaydlarining asosiy mazmuni asosida test savollari tuzildi.';

  // Try Gemini first if configured
  if (process.env.GEMINI_API_KEY) {
    try {
      const raw = await callGeminiForQuiz({
        combinedText,
        count,
        difficulty,
        fileName: fileInfo?.fileName,
      });
      const sanitized = sanitizeQuizPayload(raw, { count, fallbackSummary });
      if (sanitized.valid) {
        return {
          source_summary: sanitized.data.source_summary,
          difficulty,
          count: sanitized.data.questions.length,
          provider: 'gemini',
          fallback_used: false,
          questions: sanitized.data.questions,
        };
      }
    } catch (err) {
      console.warn('[AI Service] Gemini fallback triggered:', err.message);
    }
  }

  // Try OpenAI if configured
  if (process.env.OPENAI_API_KEY) {
    try {
      const raw = await callOpenAIForQuiz({
        combinedText,
        count,
        difficulty,
        fileName: fileInfo?.fileName,
      });
      const sanitized = sanitizeQuizPayload(raw, { count, fallbackSummary });
      if (sanitized.valid) {
        return {
          source_summary: sanitized.data.source_summary,
          difficulty,
          count: sanitized.data.questions.length,
          provider: 'openai',
          fallback_used: false,
          questions: sanitized.data.questions,
        };
      }
    } catch (err) {
      console.warn('[AI Service] OpenAI fallback triggered:', err.message);
    }
  }

  return fallbackResult();
}

async function generateHintOrExplanationWithAI({
  question,
  selected_option,
  correct_option,
  mode,
}) {
  const prompt =
    mode === 'hint'
      ? `O‘zbek tilida qisqa va foydali maslahat (hint) bering. Javobni to‘g‘ridan-to‘g‘ri aytmang, faqat fikrlash yo‘nalishini ko‘rsating.\nSavol: "${question}"`
      : `O‘zbek tilida qisqa va tushunarli tyutor izohi bering.\nSavol: "${question}"\nO‘quvchi tanlagan variant: "${selected_option || 'Tanlanmagan'}"\nTo‘g‘ri variant: "${correct_option || 'Ko‘rsatilmagan'}"\nNega to‘g‘ri javob to‘g‘riligini va agar xato tanlangan bo‘lsa, nega unday ekanini 2-3 gapda tushuntiring.`;

  if (process.env.GEMINI_API_KEY) {
    try {
      const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const interaction = await withTimeout(
        client.interactions.create({
          model: GEMINI_MODEL,
          input: prompt,
          system_instruction:
            'Siz o‘zbek tilida dars beruvchi mehribon va aniq tyutorsiz. Qisqa, ravon va tushunarli javob bering.',
          store: false,
        }),
        AI_TIMEOUT_MS
      );

      if (interaction?.output_text && interaction.output_text.trim()) {
        return {
          mode,
          response: interaction.output_text.trim(),
          provider: 'gemini',
          fallback_used: false,
        };
      }
    } catch (err) {
      console.warn('[AI Service] Hint/Explain Gemini fallback:', err.message);
    }
  }

  if (process.env.OPENAI_API_KEY) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), AI_TIMEOUT_MS);
    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: OPENAI_MODEL,
          temperature: 0.4,
          messages: [
            {
              role: 'system',
              content:
                'Siz o‘zbek tilida dars beruvchi mehribon va aniq tyutorsiz. 2-3 gapda ravon javob bering.',
            },
            { role: 'user', content: prompt },
          ],
        }),
      });
      if (res.ok) {
        const json = await res.json();
        const content = json?.choices?.[0]?.message?.content?.trim();
        if (content) {
          return {
            mode,
            response: content,
            provider: 'openai',
            fallback_used: false,
          };
        }
      }
    } catch (err) {
      console.warn('[AI Service] Hint/Explain OpenAI fallback:', err.message);
    } finally {
      clearTimeout(timer);
    }
  }

  return {
    mode,
    response: generateFallbackHintOrExplain({
      question,
      selected_option,
      correct_option,
      mode,
    }),
    provider: 'fallback',
    fallback_used: true,
  };
}

module.exports = {
  generateQuizWithAI,
  generateHintOrExplanationWithAI,
};
