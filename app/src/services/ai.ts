import type { GenerationDocument } from '../types';

const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

interface GenerateResponse {
    candidates: {
        content: {
            parts: {
                text: string;
            }[];
        };
    }[];
}

export async function generateAdCopies(
    inputs: GenerationDocument['inputs']
): Promise<any> {
    if (!API_KEY) {
        throw new Error('Google API Key is missing');
    }

    const prompt = `
    You are the "Ad Copy Inspiration Engine," an elite AI copywriting expert specialized in digital marketing for the Taiwan market.
    
    Product Name: ${inputs.productName}
    Target Audience: ${inputs.targetAudience}
    Tone: ${inputs.tone}
    Features: ${inputs.features}

    Generate 3 distinct ad copy variations (e.g., Emotional, Benefit-focused, FOMO) in Traditional Chinese (Taiwan).
    
    Output strictly as JSON with this structure:
    {
      "ad_copies": [
        {
          "id": 1,
          "headline": "Catchy Headline (max 15 chars)",
          "body": "Main ad copy text (max 100 tokens)",
          "tags": ["Tag1", "Tag2"],
          "predicted_ctr_score": "High"
        }
      ]
    }
  `;

    try {
        const response = await fetch(`${API_URL}?key=${API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }]
            })
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }

        const data: GenerateResponse = await response.json();
        const text = data.candidates[0].content.parts[0].text;

        // Extract JSON from the response (handle potential markdown code blocks)
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error('Failed to parse JSON from AI response');
        }

        return JSON.parse(jsonMatch[0]);
    } catch (error) {
        console.error('AI Generation Error:', error);
        throw error;
    }
}
