import React from 'react';
import { FileText, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <div className="text-center space-y-4">
      <div className="flex justify-center mb-6">
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-brand-400 to-indigo-500 rounded-full blur opacity-30 animate-pulse"></div>
          <div className="relative bg-white p-4 rounded-full shadow-lg border border-slate-100">
            <FileText className="w-10 h-10 text-brand-600" />
            <Sparkles className="w-4 h-4 text-amber-400 absolute top-2 right-3 animate-ping" style={{ animationDuration: '3s' }} />
          </div>
        </div>
      </div>
      <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
        Mark <span className="text-brand-600">My Words</span>
      </h1>
      <p className="max-w-2xl mx-auto text-lg text-slate-600">
        Transform PDFs, Word Docs, Excel Sheets, and Images into clean, structured Markdown using AI.
      </p>
    </div>
  );
};