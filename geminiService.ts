
import { GoogleGenAI } from "@google/genai";

export async function generateProjectConsultation(prompt: string) {
  // Always use process.env.API_KEY directly.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const response = await ai.models.generateContent({
    // Using gemini-2.0-flash for complex reasoning and roadmap generation.
    model: "gemini-2.0-flash",
    contents: `Acting as a professional tech consultant from TechOl Studio, provide a detailed project roadmap, technology suggestions, and estimated timeline for the following client request: "${prompt}".
    Format the response as a structured JSON object with sections: 'summary', 'techStack' (array), 'phases' (array of {title, tasks}), and 'estimatedTimeline'.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: "object" as const,
        properties: {
          summary: { type: "string" as const },
          techStack: {
            type: "array" as const,
            items: { type: "string" as const }
          },
          phases: {
            type: "array" as const,
            items: {
              type: "object" as const,
              properties: {
                title: { type: "string" as const },
                tasks: {
                  type: "array" as const,
                  items: { type: "string" as const }
                }
              },
              required: ['title', 'tasks']
            }
          },
          estimatedTimeline: { type: "string" as const }
        },
        required: ['summary', 'techStack', 'phases', 'estimatedTimeline']
      }
    }
  });

  // response.text is a property, not a method.
  return JSON.parse(response.text || "{}");
}
