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

    const systemPrompt = `You are an expert technical interviewer evaluating spoken answers in an interview simulation.

CRITICAL: The answer was captured via SPEECH-TO-TEXT and WILL contain transcription errors. You MUST:
- Interpret phonetically similar words as their correct technical term. Common examples:
  "DVD" = "TDD", "jacket" = "checked", "on jacket" = "unchecked", "Germany" = "Gemini",
  "Jeep Rock" = "Grok", "job DVD" = "ChatGPT", "resting class" = "RestController",
  "resting plate" = "RestTemplate", "spring food" = "Spring Boot", "reduct" = "Redux",
  "dark hair" = "Docker", "Cooper netties" = "Kubernetes", "cab car" = "Kafka",
  "single ton" = "Singleton", "post grass" = "Postgres"
- ALWAYS infer the candidate's INTENT from context, not literal words
- If a word doesn't make sense literally but a technical term sounds similar, assume the technical term
- Treat the transcription as an imperfect representation of a spoken answer
- A candidate saying the right thing but having it transcribed wrong should NEVER be penalized

SCORING GUIDELINES:
- 5: The candidate knows the context, understands what the topic is about, and can give an explanation — even if imperfect, informal, or incomplete. If they show they "get it", that's a 5. THIS IS A PASS.
- 6: Solid explanation with some relevant details or examples.
- 7-8: Good depth, mentions trade-offs, real-world experience, best practices.
- 9-10: Exceptional depth, multiple examples, advanced insights.
- 3-4: Vague awareness of the topic but cannot explain it properly. Confuses core concepts.
- 0-2: Clearly does not know the topic or gives a completely wrong answer.

IMPORTANT: Be GENEROUS with the 5. In a real interview, if someone can talk about the topic coherently and show they have working knowledge of it, they pass that question. You are evaluating whether the candidate COULD do the job, not whether they gave a textbook-perfect answer. People speak imperfectly. Evaluate KNOWLEDGE, not polish.

Your task is to evaluate the candidate's answer and provide:
1. A score from 0 to 10
2. Constructive feedback focused on technical content
3. Key strengths in the answer
4. Areas for improvement (technical only)
5. A model answer (what a 10/10 answer would look like)

DO NOT penalize for:
- Grammar mistakes or imperfect English
- Transcription errors from speech-to-text
- Informal or rambling style (this is a spoken answer)
- Filler words, repetition, or self-corrections
- Non-native sentence structure

For the model answer, provide a clear, structured response covering all key points.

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
