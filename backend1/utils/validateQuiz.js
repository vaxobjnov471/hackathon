const ALLOWED_COUNTS = [3, 5, 10];
const ALLOWED_DIFFICULTIES = ['Oson', 'O‘rta', 'Qiyin'];

function normalizeDifficulty(value) {
  if (!value || typeof value !== 'string') return 'O‘rta';
  const cleaned = value.trim().toLowerCase().replace(/['`’‘ʻ]/g, '');
  if (cleaned === 'oson' || cleaned === 'easy') return 'Oson';
  if (cleaned === 'orta' || cleaned === 'medium') return 'O‘rta';
  if (cleaned === 'qiyin' || cleaned === 'hard') return 'Qiyin';
  return null;
}

function normalizeCount(value) {
  if (value === undefined || value === null || value === '') return 5;
  const num = Number(value);
  if (!Number.isInteger(num) || !ALLOWED_COUNTS.includes(num)) return null;
  return num;
}

function stripJsonFences(text) {
  if (typeof text !== 'string') return '';
  let cleaned = text.trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  }
  return cleaned.trim();
}

function parseModelJson(raw) {
  if (raw && typeof raw === 'object') return raw;
  if (typeof raw !== 'string') return null;

  const stripped = stripJsonFences(raw);
  try {
    return JSON.parse(stripped);
  } catch {
    // Try extracting the outermost JSON object if extra text surrounded it
    const firstBrace = stripped.indexOf('{');
    const lastBrace = stripped.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      try {
        return JSON.parse(stripped.slice(firstBrace, lastBrace + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

function sanitizeQuestion(item, idx) {
  if (!item || typeof item !== 'object') return null;

  const question = typeof item.question === 'string' ? item.question.trim() : '';
  if (!question) return null;

  if (!Array.isArray(item.options) || item.options.length < 4) return null;
  const options = item.options.slice(0, 4).map((opt) => String(opt ?? '').trim());
  if (options.some((opt) => !opt)) return null;

  const correctIndex = Number(item.correct_index);
  if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) {
    return null;
  }

  const explanation =
    typeof item.explanation === 'string' && item.explanation.trim()
      ? item.explanation.trim()
      : `To‘g‘ri javob — "${options[correctIndex]}". Bu variant berilgan material mazmuniga to‘liq mos keladi.`;

  const hint =
    typeof item.hint === 'string' && item.hint.trim()
      ? item.hint.trim()
      : 'Savoldagi asosiy kalit tushunchaga e’tibor bering va noto‘g‘ri variantlarni mantiqan chiqarib tashlang.';

  return {
    id: idx + 1,
    question,
    options,
    correct_index: correctIndex,
    explanation,
    hint,
  };
}

function sanitizeQuizPayload(rawPayload, { count, fallbackSummary }) {
  const parsed = parseModelJson(rawPayload);
  if (!parsed || !Array.isArray(parsed.questions)) {
    return { valid: false, data: null };
  }

  const validQuestions = [];
  for (const item of parsed.questions) {
    const sanitized = sanitizeQuestion(item, validQuestions.length);
    if (sanitized) {
      validQuestions.push(sanitized);
    }
    if (validQuestions.length >= count) break;
  }

  if (validQuestions.length === 0) {
    return { valid: false, data: null };
  }

  const sourceSummary =
    typeof parsed.source_summary === 'string' && parsed.source_summary.trim().length >= 15
      ? parsed.source_summary.trim()
      : fallbackSummary;

  return {
    valid: true,
    data: {
      source_summary: sourceSummary,
      questions: validQuestions,
    },
  };
}

module.exports = {
  ALLOWED_COUNTS,
  ALLOWED_DIFFICULTIES,
  normalizeDifficulty,
  normalizeCount,
  parseModelJson,
  sanitizeQuizPayload,
};
