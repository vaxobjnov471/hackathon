const path = require('path');
const { PDFParse } = require('pdf-parse');
const mammoth = require('mammoth');

const ALLOWED_EXTENSIONS = new Set(['.pdf', '.txt', '.docx', '.md']);
const MAX_EXTRACTED_CHARS = Number(process.env.MAX_EXTRACTED_CHARS) || 12000;

function cleanExtractedText(rawText) {
  if (!rawText || typeof rawText !== 'string') return '';
  return rawText
    .replace(/^\uFEFF/, '')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function truncateCleanly(text, maxChars = MAX_EXTRACTED_CHARS) {
  if (!text || text.length <= maxChars) {
    return { text, truncated: false };
  }

  const slice = text.slice(0, maxChars);
  const lastPeriod = Math.max(
    slice.lastIndexOf('. '),
    slice.lastIndexOf('! '),
    slice.lastIndexOf('? '),
    slice.lastIndexOf('\n')
  );

  const cutIndex = lastPeriod > maxChars * 0.7 ? lastPeriod + 1 : maxChars;
  return {
    text: slice.slice(0, cutIndex).trim(),
    truncated: true,
  };
}

async function extractTextFromPdf(buffer) {
  const parser = new PDFParse({ data: buffer });
  try {
    const result = await parser.getText();
    return {
      text: cleanExtractedText(result?.text || ''),
      pages: result?.total || null,
    };
  } finally {
    await parser.destroy().catch(() => {});
  }
}

async function extractTextFromDocx(buffer) {
  const result = await mammoth.extractRawText({ buffer });
  return {
    text: cleanExtractedText(result?.value || ''),
    pages: null,
  };
}

function extractTextFromPlain(buffer) {
  return {
    text: cleanExtractedText(buffer.toString('utf8')),
    pages: null,
  };
}

async function extractTextFromFile(file) {
  if (!file) {
    return {
      hasFile: false,
      fileName: null,
      extension: null,
      text: '',
      originalLength: 0,
      truncated: false,
      isScannedOrEmpty: false,
      extractionError: null,
    };
  }

  const ext = path.extname(file.originalname || '').toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    const err = new Error(
      `Qo‘llab-quvvatlanmaydigan fayl formati (${ext || 'noma’lum'}). Faqat .pdf, .txt, .docx yoki .md fayllarni yuklang.`
    );
    err.statusCode = 400;
    throw err;
  }

  let rawExtracted = '';
  let extractionError = null;

  try {
    if (ext === '.pdf') {
      const parsed = await extractTextFromPdf(file.buffer);
      rawExtracted = parsed.text;
    } else if (ext === '.docx') {
      const parsed = await extractTextFromDocx(file.buffer);
      rawExtracted = parsed.text;
    } else {
      const parsed = extractTextFromPlain(file.buffer);
      rawExtracted = parsed.text;
    }
  } catch (err) {
    extractionError = err.message || 'Fayldan matn ajratib olishda xatolik yuz berdi.';
    rawExtracted = '';
  }

  const originalLength = rawExtracted.length;
  const { text, truncated } = truncateCleanly(rawExtracted, MAX_EXTRACTED_CHARS);
  const isScannedOrEmpty = text.replace(/\s+/g, '').length < 20;

  return {
    hasFile: true,
    fileName: file.originalname,
    extension: ext,
    text,
    originalLength,
    truncated,
    isScannedOrEmpty,
    extractionError,
  };
}

module.exports = {
  ALLOWED_EXTENSIONS,
  MAX_EXTRACTED_CHARS,
  cleanExtractedText,
  truncateCleanly,
  extractTextFromFile,
};
