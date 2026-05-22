import { NextRequest, NextResponse } from 'next/server';
import { InterviewScorer, InterviewAnswer } from '@/lib/evaluation/interviewScorer';

const scorer = new InterviewScorer();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const { answer, questionId, questionText, modelAnswer } = body;
    
    if (!answer || !questionId || !questionText) {
      return NextResponse.json(
        { error: 'Missing required fields: answer, questionId, questionText' },
        { status: 400 }
      );
    }

    const interviewAnswer: InterviewAnswer = {
      text: answer,
      questionId,
      questionText,
      modelAnswer
    };

    const result = scorer.evaluateAnswer(interviewAnswer);

    return NextResponse.json({
      success: true,
      evaluation: result
    });

  } catch (error) {
    console.error('Error evaluating answer:', error);
    return NextResponse.json(
      { error: 'Failed to evaluate answer' },
      { status: 500 }
    );
  }
}
