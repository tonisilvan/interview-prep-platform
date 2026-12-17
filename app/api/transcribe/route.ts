import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = process.env.OPENAI_API_KEY ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
}) : null;

export async function POST(request: NextRequest) {
  try {
    if (!openai) {
      return NextResponse.json(
        { error: 'OpenAI API not configured. Transcription is unavailable.' },
        { status: 503 }
      );
    }

    const formData = await request.formData();
    const audioFile = formData.get('audio') as File;
    const context = formData.get('context') as string | null;

    if (!audioFile) {
      return NextResponse.json(
        { error: 'Audio file is required' },
        { status: 400 }
      );
    }

    // Use Whisper with a technical prompt to improve accuracy
    const technicalPrompt = `Technical software engineering interview. Common terms: Java, Spring Boot, Kubernetes, Docker, Kafka, REST API, microservices, TDD, BDD, CI/CD, PostgreSQL, MongoDB, Redis, AWS, S3, Lambda, EC2, React, Angular, TypeScript, Singleton, Factory, Observer, checked exceptions, unchecked exceptions, dependency injection, inversion of control, OAuth, JWT, SOLID principles, design patterns, Agile, Scrum, sprint, retrospective, LLM, GPT, Gemini, RAG, embeddings, vector database.${context ? ` Topic: ${context}.` : ''}`;

    const transcription = await openai.audio.transcriptions.create({
      file: audioFile,
      model: 'whisper-1',
      language: 'en',
      prompt: technicalPrompt,
    });

    return NextResponse.json({ text: transcription.text });
  } catch (error) {
    console.error('Transcription error:', error);
    return NextResponse.json(
      { error: 'Failed to transcribe audio' },
      { status: 500 }
    );
  }
}
