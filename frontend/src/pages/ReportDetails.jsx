import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import API from '../utils/api';
import html2pdf from 'html2pdf.js';
import { Download, CheckCircle, AlertTriangle, Lightbulb, Code, UserCheck } from 'lucide-react';

export default function ReportDetails() {
  const { id } = useParams();
  const [report, setReport] = useState(null);

  useEffect(() => {
    API.get(`/resume/reports/${id}`).then((res) => setReport(res.data));
  }, [id]);

  const handleDownload = () => {
    const element = document.getElementById('report-content');
    html2pdf().from(element).save(`Resume_Report_${id}.pdf`);
  };

  if (!report) return <div className="p-8 text-center text-slate-300">Loading Report...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">AI Analysis Output</h1>
        <button onClick={handleDownload} className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg transition font-medium">
          <Download className="w-4 h-4" />
          <span>Download PDF Report</span>
        </button>
      </div>

      <div id="report-content" className="bg-slate-800 border border-slate-700 rounded-2xl p-8 space-y-8 text-white">
        {/* ATS Score */}
        <div className="flex items-center justify-between border-b border-slate-700 pb-6">
          <div>
            <h2 className="text-xl font-bold">ATS Compatibility Score</h2>
            <p className="text-slate-400 text-sm">Automated evaluation based on modern hiring benchmarks</p>
          </div>
          <div className="text-4xl font-extrabold text-sky-400 bg-sky-500/10 px-6 py-3 rounded-2xl border border-sky-500/30">
            {report.atsScore}/100
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-700">
            <h3 className="font-semibold text-sky-400 flex items-center mb-3"><Code className="w-4 h-4 mr-2" /> Technical Skills</h3>
            <div className="flex flex-wrap gap-2">
              {report.technicalSkills.map((s, i) => <span key={i} className="bg-slate-800 text-slate-200 px-3 py-1 rounded-md text-xs border border-slate-700">{s}</span>)}
            </div>
          </div>
          <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-700">
            <h3 className="font-semibold text-purple-400 flex items-center mb-3"><UserCheck className="w-4 h-4 mr-2" /> Soft Skills</h3>
            <div className="flex flex-wrap gap-2">
              {report.softSkills.map((s, i) => <span key={i} className="bg-slate-800 text-slate-200 px-3 py-1 rounded-md text-xs border border-slate-700">{s}</span>)}
            </div>
          </div>
        </div>

        {/* Missing Skills */}
        <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-700">
          <h3 className="font-semibold text-amber-400 flex items-center mb-3"><AlertTriangle className="w-4 h-4 mr-2" /> Recommended / Missing Skills</h3>
          <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
            {report.missingSkills.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-emerald-400 flex items-center mb-3"><CheckCircle className="w-4 h-4 mr-2" /> Key Strengths</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {report.strengths.map((s, i) => <li key={i} className="bg-emerald-500/10 border border-emerald-500/20 p-2.5 rounded-lg">{s}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-rose-400 flex items-center mb-3"><AlertTriangle className="w-4 h-4 mr-2" /> Areas for Improvement</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {report.weaknesses.map((w, i) => <li key={i} className="bg-rose-500/10 border border-rose-500/20 p-2.5 rounded-lg">{w}</li>)}
            </ul>
          </div>
        </div>

        {/* Actionable Suggestions */}
        <div className="bg-sky-950/30 border border-sky-800/50 p-5 rounded-xl">
          <h3 className="font-semibold text-sky-400 flex items-center mb-3"><Lightbulb className="w-4 h-4 mr-2" /> Actionable Suggestions</h3>
          <ul className="list-disc list-inside text-sm text-slate-300 space-y-2">
            {report.suggestions.map((sug, i) => <li key={i}>{sug}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}