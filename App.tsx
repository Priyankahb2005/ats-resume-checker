
import React, { useState, useCallback } from 'react';
import { analyzeResume } from './services/geminiService';
import { ATSAnalysis, LoadingState } from './types';
import AnalysisResult from './components/AnalysisResult';

const App: React.FC = () => {
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [analysis, setAnalysis] = useState<ATSAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'text/plain') {
      alert('Currently only .txt files are supported for direct upload. For PDFs or Word docs, please copy and paste the text into the field below.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setResumeText(text);
    };
    reader.readAsText(file);
  };

  const startAnalysis = async () => {
    if (!resumeText.trim() || !jobDescription.trim()) {
      alert('Please provide both your resume text and the job description.');
      return;
    }

    setLoadingState(LoadingState.ANALYZING);
    setError(null);

    try {
      const result = await analyzeResume(resumeText, jobDescription);
      setAnalysis(result);
      setLoadingState(LoadingState.SUCCESS);
    } catch (err) {
      console.error(err);
      setError('An error occurred during analysis. Please try again later.');
      setLoadingState(LoadingState.ERROR);
    }
  };

  const handleReset = useCallback(() => {
    setAnalysis(null);
    setLoadingState(LoadingState.IDLE);
    setResumeText('');
    setJobDescription('');
    setError(null);
  }, []);

  if (loadingState === LoadingState.SUCCESS && analysis) {
    return (
      <div className="min-h-screen bg-slate-50">
        <AnalysisResult analysis={analysis} onReset={handleReset} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-6 px-4 mb-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">AI ATS Evaluator</h1>
              <p className="text-xs text-slate-500 font-medium">Optimize your resume for modern systems</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4">
        {/* Intro */}
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">Land Your Dream Job Faster</h2>
          <p className="text-slate-600 leading-relaxed">
            Most companies use software to filter resumes before a human ever sees them. 
            Our AI simulates these Applicant Tracking Systems to give you real-time feedback.
          </p>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Job Description Side */}
          <div className="flex flex-col">
            <div className="mb-3 flex items-center justify-between">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Job Description</label>
            </div>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the target job description here..."
              className="flex-1 min-h-[400px] w-full p-4 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-slate-700 text-sm leading-relaxed transition-all shadow-sm"
            />
          </div>

          {/* Resume Side */}
          <div className="flex flex-col">
            <div className="mb-3 flex items-center justify-between">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Your Resume</label>
              <div className="relative">
                <input
                  type="file"
                  id="resume-file"
                  className="hidden"
                  onChange={handleFileUpload}
                  accept=".txt"
                />
                <label 
                  htmlFor="resume-file" 
                  className="text-xs font-semibold text-indigo-600 cursor-pointer hover:text-indigo-500 underline decoration-indigo-200 underline-offset-4"
                >
                  Upload .txt
                </label>
              </div>
            </div>
            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your resume content here (plain text)..."
              className="flex-1 min-h-[400px] w-full p-4 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-slate-700 text-sm leading-relaxed transition-all shadow-sm"
            />
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col items-center">
          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg border border-red-100 flex items-center gap-2 max-w-lg">
              <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}

          <button
            onClick={startAnalysis}
            disabled={loadingState === LoadingState.ANALYZING}
            className={`
              group relative flex items-center gap-3 px-10 py-4 rounded-full font-bold text-lg transition-all shadow-lg
              ${loadingState === LoadingState.ANALYZING 
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-indigo-200 transform hover:-translate-y-0.5 active:translate-y-0'
              }
            `}
          >
            {loadingState === LoadingState.ANALYZING ? (
              <>
                <svg className="animate-spin h-5 w-5 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing Resume...
              </>
            ) : (
              <>
                Analyze My Resume
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </>
            )}
          </button>
          
          <p className="mt-4 text-slate-400 text-xs font-medium uppercase tracking-widest">Powered by Gemini 3 Flash</p>
        </div>
      </main>

      {/* Footer Info */}
      <footer className="mt-20 border-t border-slate-200 bg-white py-12">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div>
            <h4 className="font-bold text-slate-900 mb-4">How it works</h4>
            <p className="text-slate-600 leading-relaxed">
              We use Natural Language Processing to extract skills and keywords from your resume and compare them to the frequency and importance of keywords found in the job description.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-4">What we check</h4>
            <ul className="text-slate-600 space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-indigo-500 font-bold">✓</span> Keyword density
              </li>
              <li className="flex items-center gap-2">
                <span className="text-indigo-500 font-bold">✓</span> Action verb variety
              </li>
              <li className="flex items-center gap-2">
                <span className="text-indigo-500 font-bold">✓</span> Section structure
              </li>
              <li className="flex items-center gap-2">
                <span className="text-indigo-500 font-bold">✓</span> Quantifiable impacts
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Privacy</h4>
            <p className="text-slate-600 leading-relaxed">
              Your resume and job descriptions are processed in real-time and are never stored on our servers. The analysis is performed directly between your browser and the AI.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
