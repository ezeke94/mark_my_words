import React from 'react';
import { FileText, Mic, Layers, Download, Sparkles, Shield, FileType, Zap } from 'lucide-react';

export const About: React.FC = () => {
  const features = [
    {
      icon: <FileType className="w-6 h-6 text-indigo-600" />,
      title: "Universal Format Support",
      description: "Upload almost anything. We support PDF, Word (DOCX), Excel (XLSX), PowerPoint (PPTX), Text, CSV, and Images."
    },
    {
      icon: <Mic className="w-6 h-6 text-rose-500" />,
      title: "Audio Transcription",
      description: "Convert meetings or voice notes (MP3, WAV, M4A) into structured text with speaker identification."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-amber-500" />,
      title: "Smart Formatting",
      description: "Our AI doesn't just extract text; it infers titles, creates headers, and reconstructs tables from unstructured content."
    },
    {
      icon: <Layers className="w-6 h-6 text-blue-500" />,
      title: "Merge & Organize",
      description: "Combine multiple documents into a single master file. The AI automatically generates a descriptive filename based on the content."
    },
    {
      icon: <Download className="w-6 h-6 text-emerald-500" />,
      title: "Bulk Download",
      description: "Convert dozens of files at once and download them all as a handy ZIP archive."
    },
    {
      icon: <Shield className="w-6 h-6 text-slate-500" />,
      title: "Secure Processing",
      description: "Files are processed securely. Office files are parsed locally in your browser before being sent to Gemini for final formatting."
    }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
      <div className="p-8 sm:p-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Why use <span className="text-brand-600">Mark My Words</span>?
          </h2>
          <p className="text-slate-600">
            A powerful tool designed to streamline your documentation workflow by leveraging Google's Gemini 2.5 Flash model.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
              <div className="flex-shrink-0 w-12 h-12 bg-white rounded-lg shadow-sm border border-slate-100 flex items-center justify-center">
                {feature.icon}
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">{feature.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-brand-50 rounded-xl border border-brand-100 flex items-center gap-4">
          <div className="p-3 bg-brand-100 rounded-full text-brand-600">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-semibold text-brand-900">Powered by Gemini 2.5 Flash</h4>
            <p className="text-sm text-brand-700 mt-1">
              Experience lightning-fast processing with a 1M token context window, capable of handling large documents and long audio files with ease.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};