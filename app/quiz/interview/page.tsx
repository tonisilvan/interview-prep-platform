'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { sections } from '@/lib/data/sections';
import { Question } from '@/lib/data/types';
import { Clock, Mic, Square, Loader2, RotateCcw, CheckCircle, XCircle, SkipForward } from 'lucide-react';

// Distribution: 5 from Phase 1, 2 from Phase 2, 3 from Phase 3
const PHASE_DISTRIBUTION = { 1: 5, 2: 2, 3: 3 };
const TOTAL_QUESTIONS = 10;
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
    emoji: '\u{1F468}\u200D\u{1F4BB}',
    description: 'Junior/Mid level. Focus on fundamentals and correct usage.',
    difficultyBias: ['easy', 'medium'],
    evaluationContext: 'junior/mid-level software engineer. Expect correct fundamentals, basic understanding of concepts, and simple examples. Be encouraging.',
  },
  {
    id: 'senior',
    label: 'Senior Engineer',
    emoji: '\u{1F9D1}\u200D\u{1F4BB}',
    description: 'Deep technical knowledge, trade-offs, and real-world experience.',
    difficultyBias: ['medium', 'hard'],
    evaluationContext: 'senior software engineer. Expect deep technical knowledge, trade-offs, real-world examples, performance considerations, and best practices.',
  },
  {
    id: 'lead',
    label: 'Tech Lead / Team Lead',
    emoji: '\u{1F451}',
    description: 'Architecture decisions, team guidance, and technical strategy.',
    difficultyBias: ['medium', 'hard'],
    evaluationContext: 'tech lead / team lead. Expect architecture-level thinking, mentoring perspective, decision-making rationale, team impact, and strategic trade-offs.',
  },
  {
    id: 'architect',
    label: 'Software Architect',
    emoji: '\u{1F3D7}\uFE0F',
    description: 'System design, scalability, and cross-cutting concerns.',
    difficultyBias: ['hard'],
    evaluationContext: 'software architect. Expect system-level thinking, scalability patterns, cross-cutting concerns, long-term maintainability, and enterprise-grade solutions.',
  },
];

interface QuestionWithSection {
  question: Question;
  sectionTitle: string;
}

interface QuestionResult {
  question: Question;
  sectionTitle: string;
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

function selectInterviewQuestions(role: InterviewRole): QuestionWithSection[] {
  const selected: QuestionWithSection[] = [];

  for (const [phaseStr, count] of Object.entries(PHASE_DISTRIBUTION)) {
    const phase = Number(phaseStr) as 1 | 2 | 3;
    const phaseSections = sections.filter(s => s.phase === phase);
    
    // Gather all questions from this phase with their section info
    const allPhaseQuestions: QuestionWithSection[] = [];
    for (const section of phaseSections) {
      for (const question of section.questions) {
        allPhaseQuestions.push({ question, sectionTitle: section.title });
      }
    }

    // Filter by role difficulty bias
    const biased = allPhaseQuestions.filter(q => {
      if (!q.question.difficulty) return true;
      return role.difficultyBias.includes(q.question.difficulty);
    });

    // Use biased if enough, otherwise fall back to all
    const pool = biased.length >= count ? biased : allPhaseQuestions;
    const shuffled = shuffleArray(pool);
    selected.push(...shuffled.slice(0, count));
  }

  // Shuffle the final selection so phases aren't in order
  return shuffleArray(selected);
}

export default function InterviewPage() {
  const [selectedRole, setSelectedRole] = useState<InterviewRole | null>(null);
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [interviewQuestions, setInterviewQuestions] = useState<QuestionWithSection[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState<QuestionResult[]>([]);
  const [interviewCompleted, setInterviewCompleted] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);

  // Recording state
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState('');
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (interviewStarted && !interviewCompleted) {
      interval = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [interviewStarted, interviewCompleted]);


  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startInterview = () => {
    if (!selectedRole) return;
    const selected = selectInterviewQuestions(selectedRole);
    setInterviewQuestions(selected);
    setInterviewStarted(true);
    setCurrentIndex(0);
    setResults([]);
    setInterviewCompleted(false);
    setTimeElapsed(0);
    setTranscript('');
  };

  const startRecording = async () => {
    setError('');
    setTranscript('');
    audioChunksRef.current = [];

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        stream.getTracks().forEach(track => track.stop());
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        await transcribeAudio(audioBlob);
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start(1000); // collect data every second
      setIsRecording(true);
    } catch (e) {
      console.error('Error starting recording:', e);
      setError('Microphone access denied. Please allow microphone access.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const transcribeAudio = async (audioBlob: Blob) => {
    setIsTranscribing(true);
    const current = interviewQuestions[currentIndex];

    try {
      const formData = new FormData();
      formData.append('audio', audioBlob, 'recording.webm');
      formData.append('context', current.sectionTitle);

      const response = await fetch('/api/transcribe', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Transcription failed');
      }

      const result = await response.json();
      setTranscript(result.text);
    } catch (e) {
      console.error('Transcription error:', e);
      setError('Failed to transcribe audio. Please try again.');
    } finally {
      setIsTranscribing(false);
    }
  };

  const submitAnswer = async () => {
    if (!transcript.trim()) {
      setError('Please record an answer first');
      return;
    }

    setIsEvaluating(true);
    setError('');

    const current = interviewQuestions[currentIndex];

    try {
      const response = await fetch('/api/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: current.question.text,
          answer: transcript,
          context: `${current.sectionTitle} | Role: ${selectedRole?.evaluationContext || 'senior software engineer'}`,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to evaluate');
      }

      const result = await response.json();

      const questionResult: QuestionResult = {
        question: current.question,
        sectionTitle: current.sectionTitle,
        transcript,
        score: result.score,
        feedback: result.feedback,
        strengths: result.strengths || [],
        improvements: result.improvements || [],
      };

      const newResults = [...results, questionResult];
      setResults(newResults);

      if (currentIndex < interviewQuestions.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setTranscript('');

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
    const current = interviewQuestions[currentIndex];
    const questionResult: QuestionResult = {
      question: current.question,
      sectionTitle: current.sectionTitle,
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
    } else {
      setInterviewCompleted(true);
    }
  };

  // --- START SCREEN ---
  if (!interviewStarted) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/"
          className="inline-flex items-center text-green-600 hover:text-green-700 mb-6"
        >
          <span className="mr-2">←</span>
          Back to Dashboard
        </Link>

        <div className="bg-white rounded-xl border border-gray-200 p-8">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">🎤</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Interview Simulation</h1>
            <p className="text-gray-600">Full interview with questions from all topics</p>
          </div>

          {/* Role Selection */}
          <div className="mb-8">
            <h2 className="font-semibold text-gray-900 mb-4">What role are you interviewing for?</h2>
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

          {/* Interview Info */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
            <h2 className="font-semibold text-gray-900 mb-4">Interview Format</h2>
            <ul className="text-gray-600 space-y-3">
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span><strong>10 questions</strong> from all topics combined</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span><strong>5</strong> from Phase 1 (Java, Spring, Architecture, AWS, etc.)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span><strong>2</strong> from Phase 2 (AI / LLM Applications)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span><strong>3</strong> from Phase 3 (Agile, Leadership, Behavioural)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>Difficulty adapted to your selected role</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span>You need an average of <strong>{PASS_THRESHOLD}/10</strong> to pass</span>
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
              ? 'Congratulations! You demonstrated strong knowledge across all areas.'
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
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-gray-900">Q{index + 1}: {result.question.text}</p>
                    </div>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{result.sectionTitle}</span>
                    <p className="text-sm text-gray-600 italic mt-2">&ldquo;{result.transcript}&rdquo;</p>
                  </div>
                </div>
                <span className={`text-lg font-bold px-3 py-1 rounded-lg flex-shrink-0 ${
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
            onClick={() => {
              setInterviewStarted(false);
              setInterviewCompleted(false);
              setResults([]);
              setCurrentIndex(0);
              setTimeElapsed(0);
              setTranscript('');
            }}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            New Interview
          </button>
          <Link
            href="/"
            className="flex-1 text-center px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  // --- INTERVIEW IN PROGRESS ---
  const current = interviewQuestions[currentIndex];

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
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{current.sectionTitle}</span>
            {current.question.difficulty && (
              <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
                current.question.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                current.question.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                'bg-red-100 text-red-700'
              }`}>
                {current.question.difficulty}
              </span>
            )}
          </div>
          <h2 className="text-2xl font-bold text-gray-900">
            {current.question.text}
          </h2>
        </div>

        {/* Recording Controls */}
        <div className="space-y-4">
          <div className="flex gap-3">
            {!isRecording ? (
              <button
                onClick={startRecording}
                disabled={isEvaluating || isTranscribing}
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

          {/* Transcribing Indicator */}
          {isTranscribing && (
            <div className="flex items-center gap-2 text-blue-600 bg-blue-50 px-4 py-2 rounded-lg border border-blue-200">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="font-semibold">Transcribing with Whisper AI...</span>
            </div>
          )}

          {/* Editable Transcript */}
          {transcript && !isRecording && (
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-gray-900 text-sm">Your Answer:</h4>
                <span className="text-xs text-gray-500">✏️ You can edit to fix transcription errors</span>
              </div>
              <textarea
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                className="w-full text-gray-700 text-sm bg-white border border-gray-300 rounded-lg p-3 min-h-[80px] resize-y focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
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
          disabled={!transcript.trim() || isRecording || isTranscribing || isEvaluating}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isEvaluating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Evaluating...
            </>
          ) : (
            <>
              {currentIndex < interviewQuestions.length - 1 ? 'Next Question →' : 'Finish Interview →'}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
