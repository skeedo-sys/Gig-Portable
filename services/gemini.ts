
import { GoogleGenAI, Type } from "@google/genai";
import { GigIncome } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async analyzeGigIncome(incomeHistory: GigIncome[]): Promise<any> {
    const prompt = `
      Analyze the following gig income data for a worker and provide a financial risk assessment.
      Data: ${JSON.stringify(incomeHistory)}
      
      Return a JSON object with:
      1. riskLevel: 'low' | 'medium' | 'high'
      2. score: a number between 300 and 850
      3. volatilityIndex: 0 to 1
      4. recommendations: array of 3 strings for financial improvement
      5. suggestedCreditLimit: number
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              riskLevel: { type: Type.STRING },
              score: { type: Type.NUMBER },
              volatilityIndex: { type: Type.NUMBER },
              recommendations: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              suggestedCreditLimit: { type: Type.NUMBER }
            },
            required: ["riskLevel", "score", "volatilityIndex", "recommendations", "suggestedCreditLimit"]
          }
        }
      });

      return JSON.parse(response.text);
    } catch (error) {
      console.error("Gemini Analysis Error:", error);
      return {
        riskLevel: 'medium',
        score: 650,
        volatilityIndex: 0.4,
        recommendations: ["Maintain consistent hours", "Link more platforms", "Pay existing BNPL on time"],
        suggestedCreditLimit: 1500
      };
    }
  }

  async getDynamicRepaymentPlan(loanAmount: number, incomeHistory: GigIncome[]): Promise<string> {
    const prompt = `
      Based on this worker's gig income pattern: ${JSON.stringify(incomeHistory.slice(0, 5))},
      suggest a "Dynamic Repayment Plan" for a ${loanAmount} loan. 
      Explain how Gignite.io can automatically adjust payments when income is high or low.
      Keep the response concise and encouraging.
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });
      return response.text;
    } catch (error) {
      return "Gignite will automatically scale your repayments based on your weekly earnings. In high-earning weeks, we'll help you pay down faster. During slow weeks, we'll automatically adjust to a lower minimum to protect your cash flow.";
    }
  }
}

export const geminiService = new GeminiService();
