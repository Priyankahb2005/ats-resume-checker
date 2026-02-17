
import React from 'react';
import { ATSAnalysis } from '../types';

interface AnalysisResultProps {
  analysis: ATSAnalysis;
  onReset: () => void;
}

const AnalysisResult: React.FC<AnalysisResultProps> = ({ analysis, onReset }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 border-green-200 bg-green-50';
    if (score >= 50) return 'text-yellow-600 border-yellow-200 bg-yellow-50';
    return 'text-red-600 border-red-200 bg-red-50';
  };

  const getCircleColor = (score: number) => {
    if (score >= 80) return 'stroke-green-500';
    if (score >= 50) return 'stroke-yellow-500';
    return 'stroke-red-500';
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-8 px-4">
      {/* Score Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 flex flex-col md:flex-row items-center gap-8">
        <div className="relative w-40 h-40">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="80"
              cy="80"
              r="70"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              className="text-slate-100"
            />
            <circle
              cx="80"
              cy="80"
              r="70"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              strokeDasharray={440}
              strokeDashoffset={440 - (440 * analysis.score) / 100}
              strokeLinecap="round"
              className={`${getCircleColor(analysis.score)} transition-all duration-1000 ease-out`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold text-slate-800">{analysis.score}%</span>
            <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold">ATS Score</span>
          </div>
        </div>

        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Analysis Complete</h2>
          <p className="text-slate-600 mb-4 leading-relaxed">
            Your resume was evaluated against professional hiring standards and industry-specific keywords. 
            Below is a breakdown of how well you match the role.
          </p>
          <button
            onClick={onReset}
            className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors text-sm font-medium"
          >
            Start New Scan
          </button>
        </div>
      </div>

      {/* Grid of Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strengths */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4 text-green-700 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3>Strengths</h3>
          </div>
          <ul className="space-y-3">
            {analysis.strengths.map((item, i) => (
              <li key={i} className="flex gap-2 text-slate-700 text-sm leading-relaxed">
                <span className="text-green-500 font-bold">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4 text-red-700 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3>Areas for Concern</h3>
          </div>
          <ul className="space-y-3">
            {analysis.weaknesses.map((item, i) => (
              <li key={i} className="flex gap-2 text-slate-700 text-sm leading-relaxed">
                <span className="text-red-500 font-bold">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Missing Keywords */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4 text-amber-700 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16" />
            </svg>
            <h3>Missing Keywords</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {analysis.missingKeywords.length > 0 ? (
              analysis.missingKeywords.map((item, i) => (
                <span key={i} className="px-3 py-1 bg-amber-50 text-amber-800 border border-amber-100 rounded-full text-xs font-medium">
                  {item}
                </span>
              ))
            ) : (
              <p className="text-slate-500 text-sm italic">None identified. Great matching!</p>
            )}
          </div>
        </div>

        {/* Suggestions */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4 text-indigo-700 font-semibold">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <h3>How to Improve</h3>
          </div>
          <ul className="space-y-3">
            {analysis.suggestions.map((item, i) => (
              <li key={i} className="flex gap-2 text-slate-700 text-sm leading-relaxed">
                <span className="text-indigo-500 font-bold">→</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AnalysisResult;
