import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { DropZone } from './components/DropZone';
import { FileList } from './components/FileList';
import { Header } from './components/Header';
import { About } from './components/About';
import { ProcessingStatus, ProcessedFile } from './types';
import { processFileWithGemini, generateMergedFilename } from './services/geminiService';
import { downloadZip } from './utils/zipUtils';
import { FileDown, Trash2, Merge, Loader2, Home, Info, HelpCircle } from 'lucide-react';

// New Imports
import { PrivacyPolicy, TermsOfService } from './components/Legal';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { AdPlaceholder } from './components/AdPlaceholder';

type ViewState = 'home' | 'about' | 'privacy' | 'terms' | 'faq';

const App: React.FC = () => {
  const [files, setFiles] = useState<ProcessedFile[]>([]);
  const [isMerging, setIsMerging] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>('home');

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const handleFilesAdded = useCallback((newFiles: File[]) => {
    const processedFiles: ProcessedFile[] = newFiles.map((file) => ({
      id: crypto.randomUUID(),
      originalFile: file,
      status: ProcessingStatus.IDLE,
      timestamp: Date.now(),
    }));

    setFiles((prev) => [...prev, ...processedFiles]);
    // Switch to home view if files are added while in other views
    setCurrentView('home');
  }, []);

  const updateFileStatus = useCallback((id: string, status: ProcessingStatus, markdownContent?: string, errorMessage?: string) => {
    setFiles((prev) =>
      prev.map((f) =>
        f.id === id
          ? { ...f, status, markdownContent, errorMessage }
          : f
      )
    );
  }, []);

  // Process a single file
  const processSingleFile = useCallback(async (file: ProcessedFile) => {
    if (file.status === ProcessingStatus.COMPLETED || file.status === ProcessingStatus.PROCESSING) return;

    updateFileStatus(file.id, ProcessingStatus.PROCESSING);

    try {
      const markdown = await processFileWithGemini(file.originalFile);
      updateFileStatus(file.id, ProcessingStatus.COMPLETED, markdown);
    } catch (error: any) {
      console.error("Processing error:", error);
      updateFileStatus(file.id, ProcessingStatus.ERROR, undefined, error.message || "Failed to process file");
    }
  }, [updateFileStatus]);

  // Auto-start processing when files are added
  React.useEffect(() => {
    const idleFiles = files.filter(f => f.status === ProcessingStatus.IDLE);
    if (idleFiles.length > 0) {
      idleFiles.forEach(processSingleFile);
    }
  }, [files, processSingleFile]);

  const completedFiles = useMemo(() => files.filter(f => f.status === ProcessingStatus.COMPLETED), [files]);
  const hasCompletedFiles = completedFiles.length > 0;

  const handleDownloadAll = async () => {
    if (!hasCompletedFiles) return;
    await downloadZip(completedFiles);
  };

  const handleMergeAndDownload = async () => {
    if (!hasCompletedFiles) return;
    setIsMerging(true);
    try {
        // Concatenate content
        const mergedContent = completedFiles.map(f => 
            `# Source: ${f.originalFile.name}\n\n${f.markdownContent}`
        ).join('\n\n---\n\n');

        // Generate filename
        let filename = "merged_documents.md";
        try {
            const generatedName = await generateMergedFilename(mergedContent);
            const cleanName = generatedName.replace(/[^a-zA-Z0-9._-]/g, '_');
            filename = cleanName.endsWith('.md') ? cleanName : `${cleanName}.md`;
        } catch (err) {
            console.warn("Filename generation failed, using default", err);
        }

        // Download
        const blob = new Blob([mergedContent], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
        console.error("Merge failed", error);
    } finally {
        setIsMerging(false);
    }
  };

  const handleRemoveFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const handleClearAll = () => {
    setFiles([]);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'about':
        return <About />;
      case 'privacy':
        return <PrivacyPolicy />;
      case 'terms':
        return <TermsOfService />;
      case 'faq':
        return <FAQ />;
      case 'home':
      default:
        return (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
            <div className="p-8">
              <DropZone onFilesAdded={handleFilesAdded} />
            </div>

            <div className="bg-slate-50/50 border-t border-slate-100 min-h-[200px]">
              {files.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-48 text-slate-400">
                  <FileDown className="w-12 h-12 mb-3 opacity-20" />
                  <p>No files uploaded yet</p>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center px-6 py-3 border-b border-slate-100 bg-slate-50">
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Files ({files.length})
                      </span>
                      <button 
                        onClick={handleClearAll}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Clear All
                      </button>
                  </div>
                  <FileList 
                    files={files} 
                    onRemove={handleRemoveFile} 
                    onRetry={processSingleFile}
                  />
                </>
              )}
            </div>
            
            {hasCompletedFiles && (
              <div className="p-4 bg-white border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 sticky bottom-0 z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                <div className="text-sm text-slate-600 font-medium">
                  {completedFiles.length} file{completedFiles.length !== 1 ? 's' : ''} ready
                </div>
                
                <div className="flex flex-wrap gap-3 w-full sm:w-auto">
                  <button
                    onClick={handleMergeAndDownload}
                    disabled={isMerging}
                    className="flex-1 sm:flex-none justify-center flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition-all shadow-md active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                    title="Merge all files into one Markdown document"
                  >
                    {isMerging ? <Loader2 className="w-4 h-4 animate-spin" /> : <Merge className="w-4 h-4" />}
                    Merge & Download
                  </button>

                  <button
                    onClick={handleDownloadAll}
                    className="flex-1 sm:flex-none justify-center flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-5 py-2.5 rounded-lg font-medium transition-all shadow-md active:scale-95"
                    title="Download individual files as ZIP"
                  >
                    <FileDown className="w-4 h-4" />
                    Download ZIP
                  </button>
                </div>
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex-grow flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-4xl space-y-8">
          <Header />
          
          {/* Ad Slot Top */}
          <AdPlaceholder slot="Top Banner Ad" className="mb-8" />

          {/* Navigation Tabs */}
          <div className="flex justify-center">
            <div className="bg-white p-1 rounded-lg border border-slate-200 shadow-sm inline-flex">
              <button
                onClick={() => setCurrentView('home')}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  currentView === 'home' 
                    ? 'bg-brand-50 text-brand-700 shadow-sm ring-1 ring-brand-200' 
                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Home className="w-4 h-4" />
                Converter
              </button>
              <button
                onClick={() => setCurrentView('about')}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  currentView === 'about' 
                    ? 'bg-brand-50 text-brand-700 shadow-sm ring-1 ring-brand-200' 
                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Info className="w-4 h-4" />
                About
              </button>
              <button
                onClick={() => setCurrentView('faq')}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  currentView === 'faq' 
                    ? 'bg-brand-50 text-brand-700 shadow-sm ring-1 ring-brand-200' 
                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                FAQ
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <main>
            {renderContent()}
          </main>
          
          {/* Ad Slot Bottom */}
          <AdPlaceholder slot="Bottom Banner Ad" className="mt-8" />

        </div>
      </div>
      
      <Footer onNavigate={setCurrentView} currentView={currentView} />
    </div>
  );
};

export default App;
