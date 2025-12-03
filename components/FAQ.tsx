import React from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export const FAQ: React.FC = () => {
  const faqs = [
    {
      q: "Is Mark My Words free to use?",
      a: "Yes, Mark My Words is 100% free to use. We support the platform via unobtrusive advertisements."
    },
    {
      q: "Do you store my files?",
      a: "No. Your privacy is our priority. Files are processed either locally in your browser or sent securely to the AI engine for immediate processing and then discarded. We do not save your documents on our servers."
    },
    {
      q: "What file formats do you support?",
      a: "We currently support PDF, Microsoft Word (DOCX), Excel (XLSX), PowerPoint (PPTX), plain text (TXT, CSV, MD), Images (JPG, PNG), and Audio files (MP3, WAV, M4A) for transcription."
    },
    {
      q: "How accurate is the audio transcription?",
      a: "We use Google's advanced Gemini 2.5 Flash model, which provides state-of-the-art accuracy for speech-to-text transcription, even distinguishing between different speakers."
    },
    {
      q: "Can I convert scanned PDFs?",
      a: "Yes! The AI includes Optical Character Recognition (OCR) capabilities and can read text from images and scanned PDF documents."
    },
    {
      q: "Is there a limit to file size?",
      a: "Currently, we recommend keeping files under 20MB for optimal performance. Extremely large audio or video files may time out depending on your network connection."
    }
  ];

  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 sm:p-12 max-w-4xl mx-auto">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
        <p className="text-slate-600">
          Everything you need to know about converting your files to Markdown.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className="border border-slate-200 rounded-lg overflow-hidden transition-all duration-200 hover:border-brand-200"
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex justify-between items-center p-5 text-left bg-slate-50 hover:bg-slate-100 transition-colors"
            >
              <span className="font-semibold text-slate-800">{faq.q}</span>
              {openIndex === index ? (
                <ChevronUp className="w-5 h-5 text-brand-600" />
              ) : (
                <ChevronDown className="w-5 h-5 text-slate-400" />
              )}
            </button>
            {openIndex === index && (
              <div className="p-5 bg-white border-t border-slate-100 text-slate-600 leading-relaxed">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
