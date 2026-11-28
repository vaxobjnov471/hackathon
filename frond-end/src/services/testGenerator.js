import { SAMPLE_TOPICS } from '../data/sampleTopics';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const LETTERS = ['A', 'B', 'C', 'D'];

function normalizeText(text) {
  return (text || '')
    .toLowerCase()
    .replace(/['`’‘ʻ]/g, "'")
    .trim();
}

function findMatchingSampleTopic(topicText) {
  const normalized = normalizeText(topicText);
  if (!normalized) return null;

  let bestTopic = null;
  let bestScore = 0;

  for (const topic of SAMPLE_TOPICS) {
    let score = 0;
    if (normalized.includes(normalizeText(topic.title))) {
      score += 5;
    }
    for (const kw of topic.keywords) {
      if (normalized.includes(normalizeText(kw))) {
        score += 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }

  return bestScore >= 2 ? bestTopic : null;
}

function sortByDifficulty(questions, targetDifficulty) {
  const priority = {
    [targetDifficulty]: 0,
    'O‘rta': targetDifficulty === 'O‘rta' ? 0 : 1,
    Oson: targetDifficulty === 'Oson' ? 0 : 2,
    Qiyin: targetDifficulty === 'Qiyin' ? 0 : 2,
  };

  return [...questions].sort((a, b) => {
    const diffA = priority[a.difficulty] ?? 3;
    const diffB = priority[b.difficulty] ?? 3;
    return diffA - diffB;
  });
}

function mapApiQuestion(q, idx, difficulty) {
  return {
    id: `api-${q.id ?? idx + 1}-${Date.now()}`,
    topicTag: q.topicTag || `${idx + 1}-savol`,
    difficulty: q.difficulty || difficulty,
    question: q.question,
    options: Array.isArray(q.options) ? q.options.slice(0, 4) : [],
    correctIndex: Number.isInteger(q.correct_index) ? q.correct_index : q.correctIndex ?? 0,
    hint: q.hint || '',
    explanation: q.explanation || '',
    optionLetters: LETTERS,
  };
}

export async function checkBackendHealth() {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(`${API_BASE}/api/health`, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return false;
    const data = await res.json();
    return data?.status === 'ok';
  } catch {
    return false;
  }
}

export async function requestTutorHelp({
  question,
  selectedOption,
  correctOption,
  mode = 'explanation',
}) {
  const res = await fetch(`${API_BASE}/api/hint-or-explain`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      question,
      selected_option: selectedOption || '',
      correct_option: correctOption || '',
      mode,
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Tyutor javobini olishda xatolik yuz berdi.');
  }
  return data;
}

export async function generateTest({ topicText, file = null, count = 5, difficulty = 'O‘rta' }) {
  const trimmed = (topicText || '').trim();
  if (!trimmed && !file) {
    throw new Error('Iltimos, avval mavzu matnini kiriting yoki fayl yuklang.');
  }

  const matchedSample = !file ? findMatchingSampleTopic(trimmed) : null;

  try {
    let response;
    if (file) {
      const formData = new FormData();
      formData.append('file', file);
      if (trimmed) formData.append('topic_or_notes', trimmed);
      formData.append('count', String(count));
      formData.append('difficulty', difficulty);

      response = await fetch(`${API_BASE}/api/generate-test`, {
        method: 'POST',
        body: formData,
      });
    } else {
      response = await fetch(`${API_BASE}/api/generate-test`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic_or_notes: trimmed,
          count,
          difficulty,
        }),
      });
    }

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.error || 'Serverdan test yaratishda xatolik yuz berdi.');
    }

    // If no external LLM key is active (fallback mode) and input matches a rich curated sample topic without file,
    // combine backend's real source_summary with curated sample questions for highest pedagogical quality.
    if (data.fallback_used && matchedSample && !file) {
      const curated = sortByDifficulty(matchedSample.questions, difficulty).slice(0, count);
      return {
        topicTitle: matchedSample.title,
        difficulty,
        count: curated.length,
        source: 'curated-backend',
        provider: 'curated',
        fallbackUsed: true,
        sourceSummary: data.source_summary,
        fileInfo: null,
        questions: curated.map((q) => ({ ...q, optionLetters: LETTERS })),
      };
    }

    const mappedQuestions = (data.questions || []).map((q, idx) =>
      mapApiQuestion(q, idx, difficulty)
    );

    const topicTitle = file
      ? file.name.replace(/\.[^/.]+$/, '')
      : matchedSample?.title ||
        trimmed.split(/[.!?\n:–—-]/)[0]?.trim().slice(0, 44) ||
        'Yaratilgan test';

    return {
      topicTitle,
      difficulty: data.difficulty || difficulty,
      count: mappedQuestions.length,
      source: data.provider || 'api',
      provider: data.provider || 'api',
      fallbackUsed: Boolean(data.fallback_used),
      sourceSummary: data.source_summary || '',
      fileInfo: data.file_info || null,
      questions: mappedQuestions,
    };
  } catch (err) {
    // Only fall back locally if network/server is unreachable and no validation error from server
    if (err.name === 'TypeError' || /Failed to fetch|NetworkError/i.test(err.message)) {
      if (matchedSample) {
        const curated = sortByDifficulty(matchedSample.questions, difficulty).slice(0, count);
        return {
          topicTitle: matchedSample.title,
          difficulty,
          count: curated.length,
          source: 'offline-curated',
          provider: 'offline',
          fallbackUsed: true,
          sourceSummary: `${matchedSample.title} mavzusi bo‘yicha tayyor namunaviy savollar yuklandi (offline demo rejim).`,
          fileInfo: null,
          questions: curated.map((q) => ({ ...q, optionLetters: LETTERS })),
        };
      }
    }
    throw err;
  }
}
