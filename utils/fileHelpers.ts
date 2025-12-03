import JSZip from 'jszip';
import { FileParserResult } from '../types';

// Helper to read file as ArrayBuffer
const readFileAsArrayBuffer = (file: File): Promise<ArrayBuffer> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
};

// Helper to read file as Data URL (Base64)
const readFileAsBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data URL prefix (e.g., "data:image/png;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

// Helper to read file as Text
const readFileAsText = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsText(file);
  });
};

// Simple XML tag stripper
const stripTags = (xml: string): string => {
  return xml.replace(/<[^>]+>/g, ' ');
};

// Office Parser: Extract text from DOCX/PPTX/XLSX using JSZip
const parseOfficeFile = async (file: File): Promise<string> => {
  try {
    const arrayBuffer = await readFileAsArrayBuffer(file);
    const zip = await JSZip.loadAsync(arrayBuffer);
    let textContent = `Filename: ${file.name}\nType: Office Document\n\nExtracted Content:\n`;

    // DOCX Strategy
    if (file.name.endsWith('.docx')) {
      const docXml = await zip.file('word/document.xml')?.async('string');
      if (docXml) {
        textContent += stripTags(docXml);
      }
    }
    // PPTX Strategy
    else if (file.name.endsWith('.pptx')) {
      const slideFiles = Object.keys(zip.files).filter(name => name.startsWith('ppt/slides/slide') && name.endsWith('.xml'));
      // Sort slides naturally
      slideFiles.sort((a, b) => {
        const numA = parseInt(a.match(/slide(\d+)\.xml/)?.[1] || '0');
        const numB = parseInt(b.match(/slide(\d+)\.xml/)?.[1] || '0');
        return numA - numB;
      });

      for (const slide of slideFiles) {
        const xml = await zip.file(slide)?.async('string');
        if (xml) {
          textContent += `\n--- Slide ${slide.match(/slide(\d+)/)?.[1]} ---\n`;
          textContent += stripTags(xml);
        }
      }
    }
    // XLSX Strategy (Basic)
    else if (file.name.endsWith('.xlsx')) {
        // Shared Strings (text cache)
        const sharedStrings = await zip.file('xl/sharedStrings.xml')?.async('string');
        if (sharedStrings) {
            textContent += "Shared Strings Data:\n" + stripTags(sharedStrings) + "\n\n";
        }
        // Worksheets
        const sheetFiles = Object.keys(zip.files).filter(name => name.startsWith('xl/worksheets/sheet') && name.endsWith('.xml'));
        for (const sheet of sheetFiles) {
            const xml = await zip.file(sheet)?.async('string');
            if (xml) {
                textContent += `\n--- Sheet ${sheet} Data ---\n`;
                textContent += stripTags(xml);
            }
        }
    }
    
    return textContent;
  } catch (e) {
    console.error("Failed to parse office file", e);
    throw new Error("Could not extract text from Office file. Please try saving as PDF.");
  }
};

export const prepareFileForGemini = async (file: File): Promise<FileParserResult> => {
  const fileType = file.type;
  const fileName = file.name.toLowerCase();

  // 1. Native Gemini Support (Images, PDF, Audio) - Send as Base64 Inline
  if (
    fileType === 'application/pdf' || 
    fileType.startsWith('image/') || 
    fileType.startsWith('audio/') ||
    fileName.endsWith('.mp3') ||
    fileName.endsWith('.wav') ||
    fileName.endsWith('.m4a') ||
    fileName.endsWith('.ogg')
  ) {
    const base64 = await readFileAsBase64(file);
    
    // Ensure we have a valid MIME type even if the browser doesn't detect it correctly from extension
    let mimeType = fileType;
    if (!mimeType) {
        if (fileName.endsWith('.mp3')) mimeType = 'audio/mp3';
        if (fileName.endsWith('.wav')) mimeType = 'audio/wav';
        if (fileName.endsWith('.m4a')) mimeType = 'audio/mp4';
        if (fileName.endsWith('.ogg')) mimeType = 'audio/ogg';
    }

    return {
      mimeType: mimeType || 'application/octet-stream',
      content: base64,
      isInlineData: true
    };
  }

  // 2. Text Files (TXT, CSV, JSON, MD, HTML, XML) - Send as Text
  if (
    fileType.startsWith('text/') || 
    fileName.endsWith('.csv') || 
    fileName.endsWith('.json') || 
    fileName.endsWith('.md') ||
    fileName.endsWith('.py') ||
    fileName.endsWith('.js') ||
    fileName.endsWith('.ts')
  ) {
    const text = await readFileAsText(file);
    return {
      mimeType: 'text/plain',
      content: `File Name: ${file.name}\n\n${text}`,
      isInlineData: false
    };
  }

  // 3. Office Files (DOCX, XLSX, PPTX) - Extract Text and send as Text
  if (
    fileName.endsWith('.docx') || 
    fileName.endsWith('.pptx') || 
    fileName.endsWith('.xlsx')
  ) {
    const extractedText = await parseOfficeFile(file);
    return {
      mimeType: 'text/plain',
      content: extractedText,
      isInlineData: false
    };
  }

  // Fallback: Try to read as text
  try {
      const text = await readFileAsText(file);
      return {
          mimeType: 'text/plain',
          content: `Filename: ${file.name}\n\n${text}`,
          isInlineData: false
      }
  } catch (e) {
      throw new Error(`Unsupported file type: ${fileType}. Please convert to PDF or Image.`);
  }
};