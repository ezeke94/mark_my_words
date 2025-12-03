import React, { useCallback, useState } from 'react';
import { UploadCloud, FileType } from 'lucide-react';

interface DropZoneProps {
  onFilesAdded: (files: File[]) => void;
}

export const DropZone: React.FC<DropZoneProps> = ({ onFilesAdded }) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const fileList = Array.from(e.dataTransfer.files);
      onFilesAdded(fileList);
    }
  }, [onFilesAdded]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const fileList = Array.from(e.target.files);
      onFilesAdded(fileList);
    }
    // Reset value to allow selecting same file again
    e.target.value = ''; 
  }, [onFilesAdded]);

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        relative group border-2 border-dashed rounded-xl p-10 transition-all duration-200 ease-in-out cursor-pointer
        flex flex-col items-center justify-center text-center gap-4
        ${isDragOver 
          ? 'border-brand-500 bg-brand-50/50 scale-[1.01]' 
          : 'border-slate-200 hover:border-brand-400 hover:bg-slate-50'
        }
      `}
    >
      <input
        type="file"
        multiple
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        onChange={handleFileSelect}
        accept=".pdf,.doc,.docx,.txt,.csv,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png,.webp,.mp3,.wav,.ogg,.m4a"
      />
      
      <div className={`p-4 rounded-full bg-slate-100 group-hover:bg-brand-100 transition-colors ${isDragOver ? 'bg-brand-100' : ''}`}>
        <UploadCloud className={`w-8 h-8 text-slate-400 group-hover:text-brand-600 transition-colors ${isDragOver ? 'text-brand-600' : ''}`} />
      </div>
      
      <div className="space-y-1">
        <p className="text-lg font-semibold text-slate-700">
          Click to upload or drag and drop
        </p>
        <p className="text-sm text-slate-500 max-w-sm mx-auto">
          Supports PDF, Docs, Excel, PPT, Images, and Audio
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mt-2">
        {['PDF', 'DOCX', 'XLSX', 'PPTX', 'IMG', 'AUDIO'].map((ext) => (
          <span key={ext} className="px-2 py-1 bg-white border border-slate-200 rounded text-[10px] font-medium text-slate-500 uppercase">
            {ext}
          </span>
        ))}
      </div>
    </div>
  );
};