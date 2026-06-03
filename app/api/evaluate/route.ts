import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = process.env.OPENAI_API_KEY ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
}) : null;

interface EvaluationRequest {
  question: string;
  answer: string;
  context?: string;
}

interface EvaluationResponse {
  score: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
  modelAnswer: string;
}

export async function POST(request: NextRequest) {
  try {
    if (!openai) {
      return NextResponse.json(
        { error: 'OpenAI API not configured. Voice evaluation is unavailable in this deployment.' },
        { status: 503 }
      );
    }

    const body: EvaluationRequest = await request.json();
    const { question, answer, context } = body;

    if (!question || !answer) {
      return NextResponse.json(
        { error: 'Question and answer are required' },
        { status: 400 }
      );
    }

    const systemPrompt = `You are an expert technical interviewer evaluating answers for senior software engineering and team lead positions. 

IMPORTANT: The candidate may not be a native English speaker. Focus on TECHNICAL CONTENT, not grammar or language fluency.

Your task is to evaluate the candidate's answer and provide:
1. A score from 0 to 10 (where 5+ is acceptable, 7+ is good, 9-10 is excellent)
2. Constructive feedback focused on technical content
3. Key strengths in the answer
4. Areas for improvement (technical only, not language/grammar)
5. A model answer (what a 10/10 answer would look like)

Evaluation criteria (in order of importance):
1. Technical accuracy and depth (MOST IMPORTANT)
2. Understanding of concepts and real-world applicability
3. Senior-level insights (trade-offs, alternatives, best practices)
4. Clarity of technical explanation (focus on IDEAS, not grammar)

DO NOT penalize for:
- Grammar mistakes or imperfect English
- Accent or pronunciation issues in transcription
- Informal language or filler words
- Non-native sentence structure

Be constructive and encouraging. A score of 5-6 means solid technical understanding, 7-8 is good senior-level, 9-10 is excellent.

For the model answer, provide a comprehensive, senior-level response that:
- Covers all key technical points
- Includes real-world examples and trade-offs
- Demonstrates deep understanding
- Is clear and well-structured
- Shows leadership perspective when relevant

Respond in JSON format with:
{
  "score": number (0-10),
  "feedback": "overall feedback string focused on technical content",
  "strengths": ["strength 1", "strength 2", ...],
  "improvements": ["improvement 1 (technical only)", "improvement 2 (technical only)", ...],
  "modelAnswer": "A comprehensive 10/10 answer that the candidate can learn from"
}`;

    const userPrompt = `Interview Question: ${question}

${context ? `Context/Topic: ${context}\n\n` : ''}Candidate's Answer: ${answer}

Please evaluate this answer according to the criteria.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
    });

    const result = JSON.parse(completion.choices[0].message.content || '{}');

    return NextResponse.json(result as EvaluationResponse);
  } catch (error) {
    console.error('Evaluation error:', error);
    return NextResponse.json(
      { error: 'Failed to evaluate answer' },
      { status: 500 }
    );
  }
}
