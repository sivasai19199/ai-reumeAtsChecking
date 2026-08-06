const express = require('express');
const { analyzeResume, getUserReports, getReportById } = require('../controllers/resumeController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.post('/analyze', protect, upload.single('resume'), analyzeResume);
router.get('/reports', protect, getUserReports);
router.get('/reports/:id', protect, getReportById);

module.exports = router;