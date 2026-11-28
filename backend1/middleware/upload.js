const path = require('path');
const multer = require('multer');
const { ALLOWED_EXTENSIONS } = require('../services/fileExtractor');

const MAX_FILE_SIZE_MB = Number(process.env.MAX_FILE_SIZE_MB) || 10;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'text/plain',
  'text/markdown',
  'text/x-markdown',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/octet-stream', // fallback when some browsers/curl omit exact MIME for .md/.docx
]);

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: MAX_FILE_SIZE_BYTES,
    files: 1,
  },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const mime = (file.mimetype || '').toLowerCase();

    if (!ALLOWED_EXTENSIONS.has(ext)) {
      const err = new Error(
        `Noto‘g‘ri fayl formati (${ext || 'noma’lum'}). Faqat .pdf, .txt, .docx yoki .md fayllarni yuklash mumkin.`
      );
      err.statusCode = 400;
      return cb(err);
    }

    if (mime && !ALLOWED_MIME_TYPES.has(mime)) {
      const err = new Error(
        `Fayl MIME turi (${mime}) qo‘llab-quvvatlanmaydi. Faqat .pdf, .txt, .docx yoki .md yuklang.`
      );
      err.statusCode = 400;
      return cb(err);
    }

    return cb(null, true);
  },
});

function handleFileUpload(req, res, next) {
  const singleUpload = upload.single('file');
  singleUpload(req, res, (err) => {
    if (!err) return next();

    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(413).json({
          error: `Fayl hajmi juda katta. Maksimal ruxsat etilgan hajm: ${MAX_FILE_SIZE_MB} MB.`,
        });
      }
      if (err.code === 'LIMIT_UNEXPECTED_FILE') {
        return res.status(400).json({
          error: 'Fayl maydoni nomi "file" bo‘lishi va faqat bitta fayl yuklanishi kerak.',
        });
      }
      return res.status(400).json({
        error: `Fayl yuklashda xatolik: ${err.message}`,
      });
    }

    return res.status(err.statusCode || 400).json({
      error: err.message || 'Fayl yuklashda xatolik yuz berdi.',
    });
  });
}

module.exports = {
  MAX_FILE_SIZE_MB,
  handleFileUpload,
};
