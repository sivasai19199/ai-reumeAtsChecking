const mongoose = require('mongoose');

const analysisReportSchema = new mongoose.Schema(
  {
    resumeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Resume', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    atsScore: { type: Number, required: true },
    technicalSkills: [{ type: String }],
    softSkills: [{ type: String }],
    missingSkills: [{ type: String }],
    strengths: [{ type: String }],
    weaknesses: [{ type: String }],
    suggestions: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('AnalysisReport', analysisReportSchema);