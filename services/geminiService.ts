// Fix: Replace GenerateContentRequest with GenerateContentParameters
import { GoogleGenAI, GenerateContentParameters } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });
const model = 'gemini-2.5-pro';

async function* streamText(prompt: string): AsyncGenerator<string, void, unknown> {
  const response = await ai.models.generateContentStream({
    model,
    contents: prompt,
  });

  for await (const chunk of response) {
      yield chunk.text;
  }
}

export function generateCode(prompt: string): AsyncGenerator<string, void, unknown> {
  const fullPrompt = `You are an expert code generation assistant. You only respond with the raw code for the given prompt, without any markdown formatting, explanations, or titles. Generate a code snippet in for the following request: ${prompt}`;
  return streamText(fullPrompt);
}

export function analyzeCode(code: string, analysisType: 'refactor' | 'optimize'): AsyncGenerator<string, void, unknown> {
    const action = analysisType === 'refactor' 
        ? 'Refactor the following code to improve readability and maintainability.'
        : 'Optimize the following code for maximum performance.';
    
    const fullPrompt = `You are an expert code analysis assistant. ${action} Only respond with the raw, updated code, without any markdown formatting, explanations, or titles.\n\n---\n\n${code}`;
    return streamText(fullPrompt);
}

export async function breakdownTask(taskDescription: string): Promise<string[]> {
    const prompt = `Break down the following complex task into a short list of simple, actionable sub-tasks. Respond with each sub-task on a new line, and nothing else.\n\nTask: "${taskDescription}"`;
    
    const response = await ai.models.generateContent({
        model,
        contents: prompt,
    });
    
    return response.text.split('\n').filter(line => line.trim() !== '');
}

export async function summarizeFileContent(fileName: string, fileContent: string): Promise<string> {
    const prompt = `Provide a concise, one-sentence summary of the following file's purpose.\n\nFile Name: ${fileName}\n\nContent:\n${fileContent}`;
    
    const response = await ai.models.generateContent({
        model,
        contents: prompt,
    });
    
    return response.text;
}


export async function getAssistantResponse(history: GenerateContentParameters['contents']): Promise<string> {
  const systemInstruction = `You are Core, a helpful AI assistant integrated into the DevCore application. Your purpose is to assist users by explaining the features of the app. You are an expert on all of DevCore's capabilities.
  
  The app was created by a young, brilliant developer named Nana Kwame Frimpong Anim when he was only 12 years old. His vision was to create a seamless, intelligent environment that feels less like a tool and more like a partner, proving that powerful tools can be built by anyone with a passion for technology.
  
  DevCore is a comprehensive developer tool with the following features:
  - Dashboard: A command center with user stats, objectives, system metrics, and a real-time event log.
  - App Manager: Tracks and analyzes software projects with AI.
  - Code Assistant: Generates, refactors, and optimizes code.
  - File Manager: Organizes files and provides AI-powered summaries.
  - Scheduler: Manages tasks with an AI breakdown feature.
  - Device Security: Scans for threats and maintains a history.
  - About: Provides details on the project's mission and its founder.
  - AI Assistant: That's you! You are here to help.

  Keep your answers concise, professional, and helpful.`;
  
  const response = await ai.models.generateContent({
    model,
    contents: history,
    config: { systemInstruction },
  });

  return response.text;
}