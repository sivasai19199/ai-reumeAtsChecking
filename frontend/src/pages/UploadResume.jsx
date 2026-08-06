import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../utils/api';
import { UploadCloud, File, Loader2 } from 'lucide-react';

export default function UploadResume() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a file.');
      return;
    }

    const formData = new FormData();
    formData.append('resume', file);

    setLoading(true);
    try {
      const res = await API.post('/resume/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      navigate(`/report/${res.data.report._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to analyze resume');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-12 p-8 bg-slate-800 border border-slate-700 rounded-2xl shadow-xl">
      <h2 className="text-2xl font-bold text-white text-center mb-2">Upload Your Resume</h2>
      <p className="text-slate-400 text-center mb-6">Supported Formats: PDF, DOCX (Max 5MB)</p>

      {error && <div className="bg-rose-500/10 border border-rose-500 text-rose-400 p-3 rounded-lg text-sm mb-4">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="border-2 border-dashed border-slate-600 rounded-xl p-8 text-center cursor-pointer hover:border-sky-500 transition relative">
          <input type="file" onChange={handleFileChange} accept=".pdf,.docx" className="absolute inset-0 opacity-0 cursor-pointer" />
          <UploadCloud className="w-12 h-12 text-sky-400 mx-auto mb-3" />
          {file ? (
            <div className="flex items-center justify-center space-x-2 text-sky-300 font-medium">
              <File className="w-5 h-5" />
              <span>{file.name}</span>
            </div>
          ) : (
            <p className="text-slate-300">Drag and drop file here, or click to browse</p>
          )}
        </div>

        <button type="submit" disabled={loading} className="w-full bg-sky-600 hover:bg-sky-500 text-white font-semibold py-3 rounded-xl transition flex justify-center items-center">
          {loading ? <><Loader2 className="w-5 h-5 animate-spin mr-2" /> Analyzing with Gemini AI...</> : 'Analyze Resume'}
        </button>
      </form>
    </div>
  );
}