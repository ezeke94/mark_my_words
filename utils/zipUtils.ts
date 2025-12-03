import JSZip from 'jszip';
import { ProcessedFile, ProcessingStatus } from '../types';

export const downloadZip = async (files: ProcessedFile[]) => {
  const zip = new JSZip();

  files.forEach((file) => {
    if (file.status === ProcessingStatus.COMPLETED && file.markdownContent) {
      // Create a filename.md
      const baseName = file.originalFile.name.substring(0, file.originalFile.name.lastIndexOf('.')) || file.originalFile.name;
      const fileName = `${baseName}.md`;
      
      zip.file(fileName, file.markdownContent);
    }
  });

  const content = await zip.generateAsync({ type: 'blob' });
  
  // Create download link
  const url = URL.createObjectURL(content);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'converted_documents.zip';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  // Cleanup
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
