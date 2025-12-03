import React from 'react';
import { ProcessedFile, ProcessingStatus } from '../types';
import { FileText, Loader2, CheckCircle2, AlertCircle, Trash2, Download, RefreshCw, AudioLines } from 'lucide-react';

interface FileListProps {
  files: ProcessedFile[];
  onRemove: (id: string) => void;
  onRetry: (file: ProcessedFile) => void;
}

export const FileList: React.FC<FileListProps> = ({ files, onRemove, onRetry }) => {
  
  const handleDownloadSingle = (file: ProcessedFile) => {
    if (!file.markdownContent) return;
    const blob = new Blob([file.markdownContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${file.originalFile.name.split('.')[0]}_converted.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getFileIcon = (filename: string) => {
    const ext = filename.split('.').pop()?.toLowerCase();
    
    if (['mp3', 'wav', 'ogg', 'm4a'].includes(ext || '')) {
        return <AudioLines className="w-5 h-5" />;
    }
    
    return <FileText className="w-5 h-5" />;
  };

  return (
    <div className="divide-y divide-slate-100">
      {files.map((file) => (
        <div key={file.id} className="p-4 flex items-center gap-4 hover:bg-white transition-colors group">
          
          <div className="flex-shrink-0 w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500">
            {getFileIcon(file.originalFile.name)}
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-900 truncate">
              {file.originalFile.name}
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
              <span>{(file.originalFile.size / 1024).toFixed(1)} KB</span>
              <span>•</span>
              <span className={`
                font-medium
                ${file.status === ProcessingStatus.COMPLETED ? 'text-green-600' : ''}
                ${file.status === ProcessingStatus.ERROR ? 'text-red-500' : ''}
                ${file.status === ProcessingStatus.PROCESSING ? 'text-brand-600' : ''}
              `}>
                {file.status === ProcessingStatus.IDLE && 'Waiting...'}
                {file.status === ProcessingStatus.PROCESSING && 'AI Processing...'}
                {file.status === ProcessingStatus.COMPLETED && 'Converted'}
                {file.status === ProcessingStatus.ERROR && 'Failed'}
              </span>
            </div>
            {file.errorMessage && (
              <p className="text-xs text-red-500 mt-1 truncate">{file.errorMessage}</p>
            )}
          </div>

          <div className="flex items-center gap-2">
            
            {/* Status Icons */}
            {file.status === ProcessingStatus.PROCESSING && (
              <Loader2 className="w-5 h-5 text-brand-500 animate-spin" />
            )}
            
            {file.status === ProcessingStatus.COMPLETED && (
              <button
                onClick={() => handleDownloadSingle(file)}
                className="p-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-full transition-all"
                title="Download Markdown"
              >
                <Download className="w-5 h-5" />
              </button>
            )}

            {file.status === ProcessingStatus.ERROR && (
              <button
                onClick={() => onRetry(file)}
                className="p-2 text-slate-400 hover:text-orange-500 hover:bg-orange-50 rounded-full transition-all"
                title="Retry"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
            )}

            <button
              onClick={() => onRemove(file.id)}
              className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all opacity-0 group-hover:opacity-100"
              title="Remove"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};