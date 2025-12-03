import React from 'react';

interface AdPlaceholderProps {
  slot?: string;
  className?: string;
  format?: 'horizontal' | 'rectangle' | 'vertical';
}

export const AdPlaceholder: React.FC<AdPlaceholderProps> = ({ slot = "Display Ad", className = "", format = 'horizontal' }) => {
  // Temporarily hide ads across the app by returning null.
  // This makes it easy to re-enable later: set DISABLE_ADS to false
  // or wire it to an env var (import.meta.env.VITE_HIDE_ADS) if you prefer.
  const DISABLE_ADS = true;
  if (DISABLE_ADS) return null;

  // In a real app, this would be your Google AdSense code
  // e.g. <ins class="adsbygoogle" ... />
  const heightClass = format === 'horizontal' ? 'h-24' : format === 'rectangle' ? 'h-64' : 'h-full min-h-[600px]';

  return (
    <div className={`relative w-full bg-slate-100 border border-slate-200 rounded-lg flex flex-col items-center justify-center text-slate-400 text-xs overflow-hidden ${heightClass} ${className}`}>
      <span className="font-semibold uppercase tracking-widest mb-1">Advertisement</span>
      <span>{slot}</span>
      <div className="w-full h-full absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9IiNjYmQ1ZTEiLz48L3N2Zz4=')] opacity-20"></div>
    </div>
  );
};