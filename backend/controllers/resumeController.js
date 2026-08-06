const Resume = require('../models/Resume');
const AnalysisReport = require('../models/AnalysisReport');
const { parseFile } = require('../utils/fileParser');
const genAI = require('../config/gemini');

exports.analyzeResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'Please upload a file' });

    const extractedText = await parseFile(req.file.path, req.file.mimetype);

    const resume = await Resume.create({
      userId: req.user.id,
      fileName: req.file.originalname,
      filePath: req.file.path,
      extractedText,
    });

    const prompt = `
      Analyze the following resume text and provide a comprehensive evaluation in JSON format.
      Do not include any Markdown formatting, backticks, or extra text. Output strictly valid JSON.

      JSON Structure:
      {
        "atsScore": number (0-100),
        "technicalSkills": ["skill1", "skill2"],
        "softSkills": ["skill1", "skill2"],
        "missingSkills": ["skill1", "skill2"],
        "strengths": ["strength1", "strength2"],
        "weaknesses": ["weakness1", "weakness2"],
        "suggestions": ["suggestion1", "suggestion2"]
      }

      Resume Text:
      ${extractedText}
    `;

    const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });
    const result = await model.generateContent(prompt);
    const response = await result.response;

    let rawText = response.text().trim();
    if (rawText.startsWith('```json')) {
      rawText = rawText.replace(/```json|```/g, '').trim();
    }

    const analysisResult = JSON.parse(rawText);

    const report = await AnalysisReport.create({
      resumeId: resume._id,
      userId: req.user.id,
      ...analysisResult,
    });

    res.status(201).json({ resume, report });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserReports = async (req, res) => {
  try {
    const reports = await AnalysisReport.find({ userId: req.user.id })
      .populate('resumeId', 'fileName createdAt')
      .sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getReportById = async (req, res) => {
  try {
    const report = await AnalysisReport.findById(req.params.id).populate('resumeId');
    if (!report) return res.status(404).json({ message: 'Report not found' });
    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};