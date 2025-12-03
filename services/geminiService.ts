import { GoogleGenAI, Type } from "@google/genai";
import { prepareFileForGemini } from "../utils/fileHelpers";

const processFileWithGemini = async (file: File): Promise<string> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment variables.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  // Prepare file content based on type (Inline Base64 or Extracted Text)
  const preparedFile = await prepareFileForGemini(file);

  const modelId = 'gemini-2.5-flash';

  const systemInstruction = `
    You are an expert document converter and transcriber. Your goal is to convert the provided input file into a clean, well-structured Markdown document.
    
    CRITICAL INSTRUCTIONS FOR STRUCTURE:
    - **Infer Titles**: If the document lacks a clear main title, YOU MUST GENERATE a descriptive one and add it as a Level 1 Header (# Title) at the very top.
    - **Infer Sections**: If the content is unstructured or lacks headings, logically group the text and insert Level 2 (##) or Level 3 (###) headers to create a readable hierarchy.
    - **Formatting**: Use bolding, lists, and blockquotes to enhance readability where appropriate, even if the original text was plain.

    Standard Conversion Rules:
    - If input is Audio: Transcribe the spoken content accurately. Identify speakers if possible (e.g., **Speaker 1:**). Format as a clear conversation or monologue. Ignore background noise.
    - If the input is a PDF or Image: Transcribe all text, describe diagrams, and represent tables using Markdown table syntax.
    - If the input is raw text extracted from an Office file (like DOCX, PPTX, XLSX): Clean up the text, organize it logically, and format it into beautiful Markdown. Reconstruct tables if data looks tabular.
    - Ignore XML tags or artifacts if any slipped through.
    - Do not output any conversational text. Output ONLY the Markdown content.
  `;

  let userContent: any;

  if (preparedFile.isInlineData) {
    userContent = {
      parts: [
        {
          inlineData: {
            mimeType: preparedFile.mimeType,
            data: preparedFile.content
          }
        },
        {
          text: "Convert this file into a detailed Markdown document. If it is audio, transcribe it. If it is a document, capture all text and layout structure. If headers are missing, add them."
        }
      ]
    };
  } else {
    // For text-based inputs (extracted from Office or raw text)
    userContent = {
      parts: [
        {
          text: `Please convert the following file content to Markdown. If the content lacks structure, organize it with headers:\n\n${preparedFile.content}`
        }
      ]
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: userContent,
      config: {
        systemInstruction: systemInstruction,
        // Optional: High output limit for large docs
        maxOutputTokens: 8192, 
      }
    });

    if (response.text) {
        return response.text;
    } else {
        throw new Error("Gemini returned an empty response.");
    }

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to communicate with Gemini API");
  }
};

export const generateMergedFilename = async (content: string): Promise<string> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error("API Key is missing");

  const ai = new GoogleGenAI({ apiKey });
  
  // Truncate content to avoid huge context just for a title
  const preview = content.slice(0, 20000);

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Analyze the text content provided below and generate a concise, descriptive filename (snake_case) that ends with .md.
        The filename should reflect the main topic or summary of the content.
        
        Input Text Preview:
        ${preview}`,
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    filename: { 
                        type: Type.STRING,
                        description: "A snake_case filename ending in .md, e.g., quarterly_report.md" 
                    }
                },
                required: ["filename"]
            }
        }
    });

    if (response.text) {
        const result = JSON.parse(response.text);
        let filename = result.filename;
        
        if (filename && typeof filename === 'string') {
            filename = filename.trim();
            // Ensure snake_case and correct extension
            filename = filename.replace(/\s+/g, '_');
            if (!filename.endsWith('.md')) filename += '.md';
            return filename;
        }
    }
  } catch (e) {
      console.warn("Filename generation failed, falling back to default.", e);
  }

  return "merged_documents.md";
};

export { processFileWithGemini };