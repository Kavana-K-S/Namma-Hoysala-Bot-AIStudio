// Fix: Add missing type definitions to resolve compilation errors across the application.
export type LanguageCode = 'en' | 'kn' | 'hi' | 'ta' | 'te' | 'ml';

export interface Language {
  code: LanguageCode;
  name: string;
  nativeName: string;
  greeting: string;
}

export interface Temple {
  id: string;
  name: string;
  caption: string;
  imageUrl: string;
  details: {
    significance: string[];
    highlights: string[];
  };
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  type: 'text' | 'image';
  content: string;
}