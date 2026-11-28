const { extractTextFromFile, truncateCleanly } = require('../services/fileExtractor');
const {
  generateQuizWithAI,
  generateHintOrExplanationWithAI,
} = require('../services/aiService');
const { normalizeCount, normalizeDifficulty } = require('../utils/validateQuiz');

function healthCheck(req, res) {
  return res.status(200).json({ status: 'ok' });
}

async function generateTest(req, res, next) {
  try {
    const body = req.body || {};
    const topicText =
      typeof body.topic_or_notes === 'string' ? body.topic_or_notes.trim() : '';

    const count = normalizeCount(body.count);
    if (count === null) {
      return res.status(400).json({
        error: 'Savollar soni ("count") faqat 3, 5 yoki 10 bo‘lishi mumkin.',
      });
    }

    const difficulty = normalizeDifficulty(body.difficulty);
    if (difficulty === null) {
      return res.status(400).json({
        error: 'Qiyinlik darajasi ("difficulty") faqat "Oson", "O‘rta" yoki "Qiyin" bo‘lishi mumkin.',
      });
    }

    if (!req.file && !topicText) {
      return res.status(400).json({
        error:
          'Iltimos, mavzu/konspekt matnini ("topic_or_notes") kiriting yoki .pdf, .txt, .docx, .md fayl yuklang.',
      });
    }

    const fileInfo = await extractTextFromFile(req.file);

    const combinedRaw = [
      topicText ? `Foydalanuvchi mavzusi/konspekti:\n${topicText}` : '',
      fileInfo.text ? `Yuklangan fayl mazmuni (${fileInfo.fileName}):\n${fileInfo.text}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    const { text: combinedText } = truncateCleanly(combinedRaw);

    const result = await generateQuizWithAI({
      combinedText,
      topicText,
      fileInfo,
      count,
      difficulty,
    });

    const responsePayload = {
      source_summary: result.source_summary,
      difficulty: result.difficulty,
      count: result.count,
      provider: result.provider,
      fallback_used: result.fallback_used,
      questions: result.questions,
    };

    if (fileInfo.hasFile) {
      responsePayload.file_info = {
        file_name: fileInfo.fileName,
        extracted_chars: fileInfo.originalLength,
        truncated: fileInfo.truncated,
        is_scanned_or_empty: fileInfo.isScannedOrEmpty,
      };
    }

    return res.status(200).json(responsePayload);
  } catch (err) {
    return next(err);
  }
}

async function hintOrExplain(req, res, next) {
  try {
    const body = req.body || {};
    const question = typeof body.question === 'string' ? body.question.trim() : '';
    const selectedOption =
      body.selected_option !== undefined && body.selected_option !== null
        ? String(body.selected_option).trim()
        : '';
    const correctOption =
      body.correct_option !== undefined && body.correct_option !== null
        ? String(body.correct_option).trim()
        : '';
    const rawMode =
      typeof body.mode === 'string' ? body.mode.trim().toLowerCase() : 'hint';

    if (!question) {
      return res.status(400).json({
        error: 'Savol matni ("question") bo‘sh bo‘lmasligi kerak.',
      });
    }

    if (rawMode !== 'hint' && rawMode !== 'explanation') {
      return res.status(400).json({
        error: 'Rejim ("mode") faqat "hint" yoki "explanation" bo‘lishi mumkin.',
      });
    }

    const result = await generateHintOrExplanationWithAI({
      question,
      selected_option: selectedOption,
      correct_option: correctOption,
      mode: rawMode,
    });

    return res.status(200).json(result);
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  healthCheck,
  generateTest,
  hintOrExplain,
};
