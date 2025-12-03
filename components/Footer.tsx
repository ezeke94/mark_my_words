import React from 'react';
import { Github, Twitter } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: 'home' | 'about' | 'privacy' | 'terms' | 'faq') => void;
  currentView: string;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, currentView }) => {
  const linkClass = (view: string) => `
    text-sm cursor-pointer transition-colors
    ${currentView === view ? 'text-brand-600 font-semibold' : 'text-slate-500 hover:text-brand-600'}
  `;

  return (
    <footer className="w-full mt-12 border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Mark My Words</h3>
            <p className="text-sm text-slate-500 max-w-xs">
              The smartest way to convert PDFs, Office Docs, Images, and Audio into clean, formatted Markdown using AI.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Product</h4>
              <ul className="space-y-3">
                <li><button onClick={() => onNavigate('home')} className={linkClass('home')}>Converter</button></li>
                <li><button onClick={() => onNavigate('about')} className={linkClass('about')}>Features</button></li>
                <li><button onClick={() => onNavigate('faq')} className={linkClass('faq')}>FAQ</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Legal</h4>
              <ul className="space-y-3">
                <li><button onClick={() => onNavigate('privacy')} className={linkClass('privacy')}>Privacy Policy</button></li>
                <li><button onClick={() => onNavigate('terms')} className={linkClass('terms')}>Terms of Service</button></li>
              </ul>
            </div>
          </div>

          {/* Social / Copy */}
          <div className="flex flex-col justify-between">
            <div className="flex space-x-6">
              <a href="#" className="text-slate-400 hover:text-slate-500">
                <span className="sr-only">GitHub</span>
                <Github className="h-6 w-6" />
              </a>
              <a href="#" className="text-slate-400 hover:text-slate-500">
                <span className="sr-only">Twitter</span>
                <Twitter className="h-6 w-6" />
              </a>
            </div>
            <p className="mt-8 text-xs text-slate-400">
              &copy; {new Date().getFullYear()} Mark My Words. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
