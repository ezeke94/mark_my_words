export enum ProcessingStatus {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR',
}

export interface ProcessedFile {
  id: string;
  originalFile: File;
  status: ProcessingStatus;
  markdownContent?: string;
  errorMessage?: string;
  timestamp: number;
}

export interface FileParserResult {
  mimeType: string;
  content: string; // Base64 or Text
  isInlineData: boolean; // True if sending as base64 inlineData, False if sending as text prompt
}
