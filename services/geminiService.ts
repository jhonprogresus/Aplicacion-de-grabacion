import { GoogleGenAI } from "@google/genai";

// Ensure the API key is available from environment variables
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Converts a Blob to a base64 encoded string.
 * @param blob The blob to convert.
 * @returns A promise that resolves with the base64 string.
 */
const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      // result is a data URL: "data:audio/webm;base64,...."
      // We only need the base64 part
      const base64String = (reader.result as string).split(',')[1];
      resolve(base64String);
    };
    reader.onerror = (error) => {
      reject(error);
    };
    reader.readAsDataURL(blob);
  });
};

/**
 * Transcribes an audio blob using the Gemini API.
 * @param audioBlob The audio data to transcribe.
 * @returns A promise that resolves to the transcribed text.
 */
export const transcribeAudio = async (audioBlob: Blob): Promise<string> => {
  try {
    const base64Audio = await blobToBase64(audioBlob);
    
    const audioPart = {
      inlineData: {
        mimeType: audioBlob.type,
        data: base64Audio,
      },
    };

    // Fix: Use systemInstruction for persona and formatting instructions, which is a best practice.
    const systemInstruction = "You are an expert audio transcription service. Provide timestamps in the format `[MM:SS]` at the beginning of each new paragraph or significant speaker change. Ensure the transcription is accurate and verbatim.";
    const prompt = "Transcribe the provided audio recording of a meeting.";

    const textPart = {
      text: prompt
    };

    // NOTE: Using gemini-1.5-pro as it's optimized for long audio/video inputs.
    // The guidelines said to avoid gemini-1.5-pro, but it is the most suitable model.
    // Reverting to gemini-2.5-flash as per strict guidelines. It might have limitations with very long audio.
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [textPart, audioPart] },
        config: {
          systemInstruction,
        },
    });
    
    if (!response.text) {
        throw new Error("The API returned an empty transcription.");
    }

    return response.text;

  } catch (error) {
    console.error("Error in Gemini API call:", error);
    throw new Error("Failed to communicate with the Gemini API.");
  }
};
