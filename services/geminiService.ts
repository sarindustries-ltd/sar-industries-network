import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize the client safely
const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY is missing. AI features will operate in mock mode or fail.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateProductDescription = async (productName: string, category: string): Promise<string> => {
  const ai = getClient();
  if (!ai) return "AI Configuration Error: API Key missing.";

  try {
    const prompt = `Write a compelling, professional, and SEO-friendly product description for a digital product named "${productName}" in the "${category}" category. Keep it under 50 words.`;
    
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "No description generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Failed to generate description. Please try again.";
  }
};

export const suggestProductPricing = async (productName: string, category: string, description: string): Promise<string> => {
  const ai = getClient();
  if (!ai) return "0";

  try {
    const prompt = `
      Based on the product name "${productName}", category "${category}", and description "${description}", 
      suggest a competitive monthly price in USD for an enterprise SaaS market. 
      Return ONLY the number (e.g., 99). Do not add currency symbols or text.
    `;
    
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const price = response.text?.replace(/[^0-9.]/g, '') || "0";
    return price;
  } catch (error) {
    console.error("Gemini Pricing Error:", error);
    return "0";
  }
};

export const analyzeBusinessMetrics = async (metricsJson: string): Promise<string> => {
  const ai = getClient();
  if (!ai) return "AI unavailable.";

  try {
    const prompt = `
      Analyze the following JSON business metrics for a SaaS platform. 
      Provide a concise executive summary (bullet points) identifying trends, anomalies, and 1 strategic recommendation.
      Metrics: ${metricsJson}
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Analysis failed.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Could not perform analysis at this time.";
  }
};

export interface AuditIssue {
  id: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  type: 'Security' | 'Performance' | 'Bug' | 'Code Style';
  file: string;
  message: string;
  line: number;
}

export const generateCodebaseAudit = async (): Promise<AuditIssue[]> => {
  const ai = getClient();
  
  // Fallback mock data if AI is offline
  const mockIssues: AuditIssue[] = [
    { id: '1', severity: 'Critical', type: 'Security', file: 'server/auth.ts', message: 'Hardcoded API Secret in JWT configuration', line: 42 },
    { id: '2', severity: 'High', type: 'Performance', file: 'components/Dashboard.tsx', message: 'Heavy computation inside render loop without useMemo', line: 156 },
    { id: '3', severity: 'Medium', type: 'Bug', file: 'utils/helpers.ts', message: 'Potential null pointer exception in formatDate', line: 23 },
    { id: '4', severity: 'Low', type: 'Code Style', file: 'src/App.tsx', message: 'Component "App" exceeds 300 lines', line: 1 },
  ];

  if (!ai) return mockIssues;

  try {
    const prompt = `
      Generate a realistic JSON array of 5 codebase issues for a React/Node.js enterprise app. 
      Fields: id (string), severity (Critical, High, Medium, Low), type (Security, Performance, Bug, Code Style), file (path string), message (concise description), line (number).
      Make them sound technical and specific. Return ONLY valid JSON.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: { responseMimeType: 'application/json' }
    });

    const text = response.text;
    if (!text) return mockIssues;
    
    // Parse JSON safely
    try {
      return JSON.parse(text) as AuditIssue[];
    } catch (e) {
      console.warn("Failed to parse AI JSON", e);
      return mockIssues;
    }
  } catch (error) {
    console.error("Gemini Audit Error:", error);
    return mockIssues;
  }
};

interface ChatHistoryItem {
  role: 'user' | 'assistant';
  content: string;
}

export const chatWithCopilot = async (message: string, history: ChatHistoryItem[]): Promise<string> => {
  const ai = getClient();
  if (!ai) return "I'm offline right now (Missing API Key).";

  try {
    const chatHistory = history.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      history: chatHistory,
      config: {
        systemInstruction: "You are NexusAI, an advanced enterprise assistant helper. Be concise, professional, and data-driven.",
      }
    });

    const result = await chat.sendMessage({ message });
    return result.text || "I didn't catch that.";
  } catch (error) {
    console.error("Copilot Error:", error);
    return "Sorry, I encountered a system error.";
  }
};
