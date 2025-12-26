import { GoogleGenAI } from "@google/genai";

export const editImageWithGemini = async (
  imageBase64: string, // Pure Base64 without data prefix
  prompt: string
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please ensure your environment is configured.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Cleaning the base64 string if it contains headers
  const cleanBase64 = imageBase64.includes('base64,') 
    ? imageBase64.split('base64,')[1] 
    : imageBase64;

  const mimeType = imageBase64.includes('image/jpeg') ? 'image/jpeg' : 'image/png';

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image', // Flash Image for fast editing
      contents: {
        parts: [
          // Sending image first is standard for vision-based instruction following
          {
            inlineData: {
              mimeType: mimeType,
              data: cleanBase64
            }
          },
          {
            text: `Act as a master digital photo editor specializing in passport and visa photography.
            
            Instruction: ${prompt}. 
            
            PERFORM IMAGE-TO-IMAGE EDITING. DO NOT GENERATE A NEW PERSON.
            
            CRITICAL RULES:
            1. PERSERVE IDENTITY: Keep the person's face, skin tone, features, eyes, and expressions EXACTLY as they are in the source image.
            2. BLEND: Seamlessly integrate the new attire with the person's existing neck and posture.
            3. QUALITY: The output must be a clean, high-resolution photo suitable for official government documents.
            4. BACKGROUND: If a background change was requested, make it solid and perfectly even.
            
            Return ONLY the final edited image.`,
          }
        ]
      }
    });

    // Check for image parts in the response
    const candidates = response.candidates;
    if (candidates && candidates.length > 0) {
      let modelMessage = "";
      for (const part of candidates[0].content.parts) {
         if (part.inlineData && part.inlineData.data) {
           return `data:image/png;base64,${part.inlineData.data}`;
         }
         if (part.text) {
           modelMessage += part.text;
         }
      }

      // If we got text but no image, it's likely a refusal or a safety block
      if (modelMessage) {
        throw new Error(`AI Status: ${modelMessage}`);
      }
    }
    
    // Check finish reason if no parts were useful
    if (candidates?.[0]?.finishReason) {
      throw new Error(`AI processing stopped. Reason: ${candidates[0].finishReason}. Please try a clearer photo or a different outfit.`);
    }

    throw new Error("The AI was unable to generate the edited image. This often happens if the face is obscured or the request triggers safety filters. Try a different style.");

  } catch (error: any) {
    console.error("Gemini Edit Error:", error);
    // Propagate the specific error message to the UI
    throw error;
  }
};