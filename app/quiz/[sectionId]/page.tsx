'use client';

import { use, useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { getSectionById } from '@/lib/data/sections';
import { Question } from '@/lib/data/types';
import { ArrowLeft, Clock, Mic, Square, Loader2, RotateCcw, CheckCircle, XCircle, SkipForward } from 'lucide-react';
import { notFound } from 'next/navigation';

const INTERVIEW_QUESTIONS = 10;
const PASS_THRESHOLD = 5;

interface InterviewRole {
  id: string;
  label: string;
  emoji: string;
  description: string;
  difficultyBias: ('easy' | 'medium' | 'hard')[];
  evaluationContext: string;
}

const ROLES: InterviewRole[] = [
  {
    id: 'junior',
    label: 'Software Engineer',
    emoji: '👨‍💻',
    description: 'Junior/Mid level. Focus on fundamentals and correct usage.',
    difficultyBias: ['easy', 'medium'],
    evaluationContext: 'junior/mid-level software engineer. Expect correct fundamentals, basic understanding of concepts, and simple examples. Be encouraging.',
  },
  {
    id: 'senior',
    label: 'Senior Engineer',
    emoji: '🧑‍💻',
    description: 'Deep technical knowledge, trade-offs, and real-world experience.',
    difficultyBias: ['medium', 'hard'],
    evaluationContext: 'senior software engineer. Expect deep technical knowledge, trade-offs, real-world examples, performance considerations, and best practices.',
  },
  {
    id: 'lead',
    label: 'Tech Lead / Team Lead',
    emoji: '👑',
    description: 'Architecture decisions, team guidance, and technical strategy.',
    difficultyBias: ['medium', 'hard'],
    evaluationContext: 'tech lead / team lead. Expect architecture-level thinking, mentoring perspective, decision-making rationale, team impact, and strategic trade-offs.',
  },
  {
    id: 'architect',
    label: 'Software Architect',
    emoji: '🏗️',
    description: 'System design, scalability, and cross-cutting concerns.',
    difficultyBias: ['hard'],
    evaluationContext: 'software architect. Expect system-level thinking, scalability patterns, cross-cutting concerns, long-term maintainability, and enterprise-grade solutions.',
  },
];

interface QuestionResult {
  question: Question;
  transcript: string;
  score: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function QuizSection({ 
  params 
}: { 
  params: Promise<{ sectionId: string }> 
}) {
  const { sectionId } = use(params);
  const section = getSectionById(sectionId);
  
  const [selectedRole, setSelectedRole] = useState<InterviewRole | null>(null);
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [interviewQuestions, setInterviewQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState<QuestionResult[]>([]);
  const [interviewCompleted, setInterviewCompleted] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);

  // Recording state
  const [isRecording, setIsRecording] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState('');
  const recognitionRef = useRef<any>(null);
  const finalTranscriptRef = useRef('');

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (interviewStarted && !interviewCompleted) {
      interval = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [interviewStarted, interviewCompleted]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event: any) => {
          let interimTranscript = '';
          let finalTranscript = finalTranscriptRef.current;

          for (let i = event.resultIndex; i < event.results.length; i++) {
            const t = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              finalTranscript += t + ' ';
            } else {
              interimTranscript += t;
            }
          }

          finalTranscriptRef.current = finalTranscript;
          setTranscript(finalTranscript + interimTranscript);
        };

        recognition.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setError('Error recording. Please try again.');
          setIsRecording(false);
        };

        recognitionRef.current = recognition;
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  if (!section) {
    notFound();
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startInterview = () => {
    if (!selectedRole) return;

    // Filter questions by role's difficulty bias
    const biasedQuestions = section.questions.filter(q => {
      if (!q.difficulty) return true;
      return selectedRole.difficultyBias.includes(q.difficulty);
    });

    // If not enough biased questions, fall back to all
    const pool = biasedQuestions.length >= INTERVIEW_QUESTIONS ? biasedQuestions : section.questions;
    const shuffled = shuffleArray(pool);
    const selected = shuffled.slice(0, Math.min(INTERVIEW_QUESTIONS, shuffled.length));
    setInterviewQuestions(selected);
    setInterviewStarted(true);
    setCurrentIndex(0);
    setResults([]);
    setInterviewCompleted(false);
    setTimeElapsed(0);
  };

  const startRecording = () => {
    if (!recognitionRef.current) {
      setError('Speech recognition not supported in your browser');
      return;
    }
    setError('');
    setTranscript('');
    finalTranscriptRef.current = '';
    try {
      recognitionRef.current.start();
      setIsRecording(true);
    } catch (e) {
      console.error('Error starting recording:', e);
      setError('Failed to start recording');
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  };

  const submitAnswer = async () => {
    if (!transcript.trim()) {
      setError('Please record an answer first');
      return;
    }

    setIsEvaluating(true);
    setError('');

    try {
      const response = await fetch('/api/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: interviewQuestions[currentIndex].text,
          answer: transcript,
          context: `${section.title} | Role: ${selectedRole?.evaluationContext || 'senior software engineer'}`,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to evaluate');
      }

      const result = await response.json();
      
      const questionResult: QuestionResult = {
        question: interviewQuestions[currentIndex],
        transcript,
        score: result.score,
        feedback: result.feedback,
        strengths: result.strengths || [],
        improvements: result.improvements || [],
      };

      const newResults = [...results, questionResult];
      setResults(newResults);

      // Move to next question or finish
      if (currentIndex < interviewQuestions.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setTranscript('');
        finalTranscriptRef.current = '';
      } else {
        setInterviewCompleted(true);
      }
    } catch (e) {
      console.error('Evaluation error:', e);
      setError('Failed to evaluate. Check your API key or try again.');
    } finally {
      setIsEvaluating(false);
    }
  };

  const skipQuestion = () => {
    const questionResult: QuestionResult = {
      question: interviewQuestions[currentIndex],
      transcript: '(skipped)',
      score: 0,
      feedback: 'Question was skipped',
      strengths: [],
      improvements: ['Try to answer all questions in a real interview'],
    };

    const newResults = [...results, questionResult];
    setResults(newResults);

    if (currentIndex < interviewQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setTranscript('');
      finalTranscriptRef.current = '';
    } else {
      setInterviewCompleted(true);
    }
  };

  // --- START SCREEN ---
  if (!interviewStarted) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/quiz"
          className="inline-flex items-center text-green-600 hover:text-green-700 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Interview Simulation
        </Link>

        <div className="bg-white rounded-xl border border-gray-200 p-8">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">🎤</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{section.title}</h1>
            <p className="text-gray-600">Interview Simulation</p>
          </div>

          {/* Role Selection */}
          <div className="mb-8">
            <h2 className="font-semibold text-gray-900 mb-4">Select your role</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ROLES.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role)}
                  className={`text-left p-4 rounded-xl border-2 transition-all ${
                    selectedRole?.id === role.id
                      ? 'border-green-500 bg-green-50 shadow-md'
                      : 'border-gray-200 hover:border-green-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-2xl">{role.emoji}</span>
                    <span className="font-semibold text-gray-900">{role.label}</span>
                  </div>
                  <p className="text-sm text-gray-600 ml-11">{role.description}</p>
                </button>
              ))}
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
            <h2 className="font-semibold text-gray-900 mb-4">Interview Rules</h2>
            <ul className="text-gray-600 space-y-3">
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>{Math.min(INTERVIEW_QUESTIONS, section.questions.length)} random questions from this topic</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Record your spoken answer for each question</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Each answer is evaluated by AI (0-10 score)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>You need an average of <strong>{PASS_THRESHOLD}/10</strong> to pass</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Questions adapted to your selected role level</span>
              </li>
            </ul>
          </div>

          <div className="text-center">
            <button
              onClick={startInterview}
              disabled={!selectedRole}
              className="bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors"
            >
              {selectedRole ? `Start Interview as ${selectedRole.label}` : 'Select a role to start'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- RESULTS SCREEN ---
  if (interviewCompleted) {
    const averageScore = results.length > 0
      ? results.reduce((sum, r) => sum + r.score, 0) / results.length
      : 0;
    const passed = averageScore >= PASS_THRESHOLD;
    const goodAnswers = results.filter(r => r.score >= PASS_THRESHOLD).length;
    const badAnswers = results.filter(r => r.score < PASS_THRESHOLD).length;

    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center mb-8">
          <div className="text-6xl mb-4">{passed ? '🎉' : '📚'}</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {passed ? 'Interview Passed!' : 'Interview Not Passed'}
          </h1>
          <p className="text-gray-600 mb-2">
            {passed 
              ? 'Congratulations! You demonstrated strong knowledge in this area.'
              : 'Keep studying and try again. You\'re getting closer!'}
          </p>
          {selectedRole && (
            <p className="text-sm text-gray-500 mb-4">
              Role: {selectedRole.emoji} {selectedRole.label}
            </p>
          )}

          {/* Score Summary */}
          <div className={`inline-flex items-center justify-center w-28 h-28 rounded-full mb-6 ${
            passed ? 'bg-green-100' : 'bg-red-100'
          }`}>
            <div className="text-center">
              <span className={`text-3xl font-bold ${passed ? 'text-green-600' : 'text-red-600'}`}>
                {averageScore.toFixed(1)}
              </span>
              <div className={`text-sm ${passed ? 'text-green-600' : 'text-red-600'}`}>/10</div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 bg-gray-50 rounded-lg p-6 mb-6">
            <div>
              <div className="text-gray-500 text-sm mb-1">Time</div>
              <div className="text-xl font-bold text-gray-900">{formatTime(timeElapsed)}</div>
            </div>
            <div>
              <div className="text-gray-500 text-sm mb-1">Good</div>
              <div className="text-xl font-bold text-green-600">{goodAnswers}/{results.length}</div>
            </div>
            <div>
              <div className="text-gray-500 text-sm mb-1">Needs Work</div>
              <div className="text-xl font-bold text-red-600">{badAnswers}/{results.length}</div>
            </div>
          </div>
        </div>

        {/* Detailed Results */}
        <div className="space-y-4 mb-8">
          <h2 className="text-xl font-bold text-gray-900">Detailed Results</h2>
          {results.map((result, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl border-2 p-5 ${
                result.score >= PASS_THRESHOLD ? 'border-green-200' : 'border-red-200'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3 flex-1">
                  {result.score >= PASS_THRESHOLD ? (
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900 mb-1">Q{index + 1}: {result.question.text}</p>
                    <p className="text-sm text-gray-600 italic">"{result.transcript}"</p>
                  </div>
                </div>
                <span className={`text-lg font-bold px-3 py-1 rounded-lg ${
                  result.score >= 7 ? 'bg-green-100 text-green-700' :
                  result.score >= PASS_THRESHOLD ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {result.score}/10
                </span>
              </div>
              <p className="text-sm text-gray-700 ml-8">{result.feedback}</p>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <button
            onClick={startInterview}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            Retry Interview
          </button>
          <Link
            href="/quiz"
            className="flex-1 text-center px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
          >
            Back to Topics
          </Link>
        </div>
      </div>
    );
  }

  // --- INTERVIEW IN PROGRESS ---
  const currentQuestion = interviewQuestions[currentIndex];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-gray-500" />
            <span className="font-mono text-lg font-semibold text-gray-900">
              {formatTime(timeElapsed)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {selectedRole && (
              <span className="text-sm bg-green-100 text-green-700 px-2 py-0.5 rounded font-medium">
                {selectedRole.emoji} {selectedRole.label}
              </span>
            )}
            <span className="text-sm font-semibold text-gray-600">
              Q{currentIndex + 1}/{interviewQuestions.length}
            </span>
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-green-600 h-2 rounded-full transition-all"
            style={{ width: `${((currentIndex + 1) / interviewQuestions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-xl border border-gray-200 p-8 mb-6">
        <div className="mb-6">
          <div className="text-sm text-gray-500 mb-2">Interview Question {currentIndex + 1}</div>
          <h2 className="text-2xl font-bold text-gray-900">
            {currentQuestion.text}
          </h2>
        </div>

        {/* Recording Controls */}
        <div className="space-y-4">
          <div className="flex gap-3">
            {!isRecording ? (
              <button
                onClick={startRecording}
                disabled={isEvaluating}
                className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white font-semibold rounded-lg transition-colors"
              >
                <Mic className="w-5 h-5" />
                {transcript ? 'Re-record' : 'Record Answer'}
              </button>
            ) : (
              <button
                onClick={stopRecording}
                className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-900 text-white font-semibold rounded-lg transition-colors animate-pulse"
              >
                <Square className="w-5 h-5" />
                Stop Recording
              </button>
            )}
          </div>

          {/* Recording Indicator */}
          {isRecording && (
            <div className="flex items-center gap-2 text-red-600 bg-red-50 px-4 py-2 rounded-lg border border-red-200">
              <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
              <span className="font-semibold">Recording... Speak your answer</span>
            </div>
          )}

          {/* Transcript Preview */}
          {transcript && !isRecording && (
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-2 text-sm">Your Answer:</h4>
              <p className="text-gray-700 text-sm">{transcript}</p>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 text-red-600 bg-red-50 px-4 py-3 rounded-lg border border-red-200">
              <XCircle className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm">{error}</span>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={skipQuestion}
          disabled={isEvaluating}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50 transition-colors"
        >
          <SkipForward className="w-5 h-5" />
          Skip
        </button>

        <button
          onClick={submitAnswer}
          disabled={!transcript.trim() || isRecording || isEvaluating}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isEvaluating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Evaluating...
            </>
          ) : (
            <>
              Next Question →
            </>
          )}
        </button>
      </div>
    </div>
  );
}
