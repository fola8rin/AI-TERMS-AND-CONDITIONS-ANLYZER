
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(request) {
  try {
    const data = await request.json();
    const terms = data.terms;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      
contents: `
Analyze the following Terms and Conditions carefully.

Separate your analysis into two distinct sections:

1. RISKS
Identify clauses that may be unfair, suspicious, misleading, unsafe for privacy, or financially harmful to the user.

Number each risk (1, 2, 3, etc.). For each risk, provide:
- Risk title
- Risk level: High, Medium, or Low
- The specific clause or a short quotation from the terms
- A simple explanation of why it is risky
- What the user should watch out for

2. GREEN FLAGS
Identify clauses that are fair, transparent, protective of users, or beneficial to the user.

Number each green flag (1, 2, 3, etc.). For each green flag, provide:
- Green flag title
- The specific clause or a short quotation from the terms
- A simple explanation of why it is beneficial

IMPORTANT RULES:
- Use clear headings for RISKS and GREEN FLAGS.
- Keep the numbering separate in each section, starting from 1.
- Use simple language that an ordinary person can understand.
- Only identify green flags when the terms genuinely support them.
- If there are no green flags, say "No clear green flags identified."
- If there are no significant risks, say so clearly.
- Do not invent clauses that are not present in the provided text.
- This is an informational review, not formal legal advice.
FORMATTING RULES:
- Use Markdown formatting correctly.
- Use headings for RISKS and GREEN FLAGS.
- Use numbered lists for each item.
- Use bold text for risk titles and risk levels.
- Do not use triple asterisks (***) anywhere.
- Do not wrap the entire response in a code block.


Terms and Conditions:
${terms}`,
    });

    return Response.json({
      analysis: response.text,
    });
  } catch (error) {
    console.error("Gemini API error:", error);

    return Response.json(
      { error: "Analysis failed. Please try again." },
      { status: 500 }
    );
  }
}

