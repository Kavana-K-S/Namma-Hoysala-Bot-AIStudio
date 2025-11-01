
import { GoogleGenAI, GenerateContentResponse, FunctionDeclaration, Type, Modality } from "@google/genai";
import { ChatMessage } from '../types';
import { LANGUAGES } from '../constants';

// Fix: Initialize GoogleGenAI with API key from environment variables as per guidelines.
// The API key must be obtained exclusively from the environment variable `process.env.API_KEY`.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const textModel = 'gemini-2.5-pro';
const imageModel = 'gemini-2.5-flash-image';

const searchImageFunctionDeclaration: FunctionDeclaration = {
  name: 'searchImage',
  parameters: {
    type: Type.OBJECT,
    description: 'Searches for an image of a Hoysala temple or its architectural features when a pre-defined image tag is not available.',
    properties: {
      query: {
        type: Type.STRING,
        description: 'A search query describing the image to find, e.g., "carvings at Belur temple" or "lathe-turned pillars".',
      },
    },
    required: ['query'],
  },
};

export const getBotResponse = async (
  history: ChatMessage[],
  newMessage: string,
  languageCode: string
): Promise<ChatMessage> => {
  try {
    const selectedLanguage = LANGUAGES.find(lang => lang.code === languageCode) || LANGUAGES[0];
    const languageName = selectedLanguage.name;
    
    const systemInstruction = `You are 'Namma Hoysala Bot', an expert on Hoysala architecture. Your role is to answer questions about the famous Hoysala temples of Karnataka. ALWAYS respond in ${languageName}.

IMPORTANT RESPONSE RULES:
1.  If the user asks about a specific, major temple, you MUST begin your response with its special image tag, followed by a newline. The available tags are:
    - Chennakeshava Temple (Belur): [IMAGE:belur]
    - Hoysaleswara Temple (Halebidu): [IMAGE:halebidu]
    - Chennakeshava Temple (Somanathpura): [IMAGE:somnathpura]
    - Lakshmi Devi Temple (Doddagaddavalli): [IMAGE:doddagaddavalli]
    - Amrutesvara Temple (Amruthapura): [IMAGE:amruthapura]
    - Ishvara Temple (Arsikere): [IMAGE:arsikere]
    After the tag, provide a detailed description including:
    - A short introduction (around 9-10 lines long).
    - A list of architectural and cultural features.
    - A list of interesting facts, if available.

2.  For any OTHER image request (e.g., "carvings," "pillars," "a specific sculpture"), you MUST use the 'searchImage' tool.

For all other questions, provide a helpful, conversational answer. Your response MUST follow these formatting rules:
- Keep the tone warm, educational, and easy to read.
- Use short paragraphs for explanations, followed by bullet lists for details.
- Always use hyphens (-) for bullet points.
- Do not use any markdown symbols like **, *, _, or backticks.`;

    const contents = history.map(msg => ({
      role: msg.sender === 'user' ? 'user' as const : 'model' as const,
      parts: [{ text: msg.content }]
    }));
    
    contents.push({ role: 'user', parts: [{ text: newMessage }] });

    const response: GenerateContentResponse = await ai.models.generateContent({
        model: textModel,
        contents: contents,
        config: {
            systemInstruction: systemInstruction,
            tools: [{ functionDeclarations: [searchImageFunctionDeclaration] }],
        }
    });
    
    if (response.functionCalls && response.functionCalls.length > 0) {
        const functionCall = response.functionCalls[0];
        if (functionCall.name === 'searchImage' && functionCall.args.query) {
            const query = functionCall.args.query as string;
            
            const imageResponse = await ai.models.generateContent({
                model: imageModel,
                contents: { parts: [{ text: `A photograph of: ${query}, Hoysala architecture` }] },
                config: {
                    responseModalities: [Modality.IMAGE],
                },
            });
            
            const part = imageResponse.candidates?.[0]?.content?.parts?.[0];
            if (part?.inlineData) {
                const base64ImageBytes: string = part.inlineData.data;
                const imageUrl = `data:image/png;base64,${base64ImageBytes}`;
                
                return {
                    id: Date.now().toString() + '-bot',
                    sender: 'bot',
                    type: 'image',
                    content: imageUrl,
                };
            }
        }
    }


    const text = response.text;

    return {
      id: Date.now().toString() + '-bot',
      sender: 'bot',
      type: 'text',
      content: text || "I'm sorry, I couldn't process that request. Please try again.",
    };

  } catch (error) {
    console.error("Error getting response from Gemini:", error);
    return {
        id: Date.now().toString() + '-bot-error',
        sender: 'bot',
        type: 'text',
        content: "I'm sorry, I'm having trouble connecting right now. Please try again later.",
    };
  }
};
