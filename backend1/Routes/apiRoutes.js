const express = require('express');
const { handleFileUpload } = require('../middleware/upload');
const {
  healthCheck,
  generateTest,
  hintOrExplain,
} = require('../controller/tutorController');

const router = express.Router();

router.get('/health', healthCheck);
router.post('/generate-test', handleFileUpload, generateTest);
router.post('/hint-or-explain', hintOrExplain);

module.exports = router;
