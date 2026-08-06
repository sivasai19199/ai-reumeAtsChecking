import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../utils/api';
import { FileText, Award, Calendar, ArrowRight } from 'lucide-react';

export default function Dashboard() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/resume/reports')
      .then((res) => {
        setReports(res.data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  if (loading) return <div className="p-8 text-center text-slate-300">Loading Dashboard...</div>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 mt-1">Manage and review your AI resume analysis reports</p>
        </div>
        <Link to="/upload" className="bg-sky-600 hover:bg-sky-500 text-white px-5 py-2.5 rounded-lg font-medium transition">
          + Analyze New Resume
        </Link>
      </div>

      {reports.length === 0 ? (
        <div className="bg-slate-800 rounded-xl p-12 text-center border border-slate-700">
          <FileText className="w-12 h-12 text-slate-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white">No Resume Analyzed Yet</h3>
          <p className="text-slate-400 mt-2 mb-6">Upload your first resume to generate ATS scores and skill analysis.</p>
          <Link to="/upload" className="bg-sky-600 hover:bg-sky-500 text-white px-6 py-3 rounded-lg font-medium">
            Upload Resume
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reports.map((report) => (
            <div key={report._id} className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-sky-500 transition shadow-lg">
              <div className="flex justify-between items-start mb-4">
                <FileText className="w-8 h-8 text-sky-400" />
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  report.atsScore >= 75 ? 'bg-emerald-500/20 text-emerald-400' :
                  report.atsScore >= 50 ? 'bg-amber-500/20 text-amber-400' : 'bg-rose-500/20 text-rose-400'
                }`}>
                  ATS: {report.atsScore}/100
                </span>
              </div>
              <h3 className="text-lg font-semibold text-white truncate">{report.resumeId?.fileName || 'Resume Report'}</h3>
              <div className="flex items-center text-xs text-slate-400 mt-2 mb-6">
                <Calendar className="w-3.5 h-3.5 mr-1" />
                {new Date(report.createdAt).toLocaleDateString()}
              </div>
              <Link to={`/report/${report._id}`} className="flex items-center justify-between text-sm text-sky-400 font-medium hover:underline">
                <span>View Full Analysis</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}