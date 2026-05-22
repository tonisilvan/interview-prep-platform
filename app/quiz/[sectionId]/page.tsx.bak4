'use client';

import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { getSectionById } from '@/lib/data/sections';
import { useProgress } from '@/lib/hooks/useProgress';
import { ArrowLeft, Clock, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import { notFound } from 'next/navigation';

export default function QuizSection({ 
  params 
}: { 
  params: Promise<{ sectionId: string }> 
}) {
  const { sectionId } = use(params);
  const section = getSectionById(sectionId);
  const { toggleQuestion, isLoaded } = useProgress();
  
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, 'known' | 'unknown'>>({});
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (quizStarted && !quizCompleted) {
      interval = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [quizStarted, quizCompleted]);

  if (!section) {
    notFound();
  }

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (answer: 'known' | 'unknown') => {
    const newAnswers = { ...answers, [currentIndex]: answer };
    setAnswers(newAnswers);

    if (answer === 'known') {
      toggleQuestion(section.questions[currentIndex].id);
    }

    if (currentIndex < section.questions.length - 1) {
      setTimeout(() => {
        setCurrentIndex(currentIndex + 1);
      }, 300);
    } else {
      setQuizCompleted(true);
    }
  };

  const restartQuiz = () => {
    setQuizStarted(false);
    setCurrentIndex(0);
    setAnswers({});
    setQuizCompleted(false);
    setTimeElapsed(0);
  };

  if (!quizStarted) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/quiz"
          className="inline-flex items-center text-green-600 hover:text-green-700 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Quiz Mode
        </Link>

        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{section.title}</h1>
          <p className="text-gray-600 mb-8">{section.description}</p>
          
          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <h2 className="font-semibold text-gray-900 mb-4">Quiz Instructions</h2>
            <ul className="text-left text-gray-600 space-y-2">
              <li>• You'll be shown {section.questions.length} questions</li>
              <li>• Mark each question as "I know this" or "Need to review"</li>
              <li>• Questions marked as known will be added to your progress</li>
              <li>• Take your time - there's no time limit</li>
            </ul>
          </div>

          <button
            onClick={() => setQuizStarted(true)}
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors"
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  if (quizCompleted) {
    const knownCount = Object.values(answers).filter(a => a === 'known').length;
    const percentage = Math.round((knownCount / section.questions.length) * 100);

    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
          <div className="mb-6">
            <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${
              percentage >= 80 ? 'bg-green-100' :
              percentage >= 60 ? 'bg-yellow-100' :
              'bg-red-100'
            }`}>
              <span className={`text-3xl font-bold ${
                percentage >= 80 ? 'text-green-600' :
                percentage >= 60 ? 'text-yellow-600' :
                'text-red-600'
              }`}>
                {percentage}%
              </span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Quiz Completed!</h1>
            <p className="text-gray-600">
              You knew {knownCount} out of {section.questions.length} questions
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <div className="flex items-center justify-center gap-8 text-sm">
              <div>
                <div className="text-gray-500 mb-1">Time Taken</div>
                <div className="text-2xl font-bold text-gray-900">{formatTime(timeElapsed)}</div>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div>
                <div className="text-gray-500 mb-1">Questions</div>
                <div className="text-2xl font-bold text-gray-900">{section.questions.length}</div>
              </div>
            </div>
          </div>

          <div className="space-y-3 mb-8 text-left">
            {section.questions.map((question, index) => (
              <div
                key={question.id}
                className={`flex items-start gap-3 p-4 rounded-lg ${
                  answers[index] === 'known'
                    ? 'bg-green-50 border border-green-200'
                    : 'bg-red-50 border border-red-200'
                }`}
              >
                {answers[index] === 'known' ? (
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                )}
                <p className="text-sm text-gray-700">{question.text}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-4">
            <button
              onClick={restartQuiz}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
              Retake Quiz
            </button>
            <Link
              href="/quiz"
              className="flex-1 text-center px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Back to Quizzes
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = section.questions[currentIndex];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-gray-500" />
            <span className="font-mono text-lg font-semibold text-gray-900">
              {formatTime(timeElapsed)}
            </span>
          </div>
          <span className="text-sm text-gray-600">
            Question {currentIndex + 1} of {section.questions.length}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-green-600 h-2 rounded-full transition-all"
            style={{ width: `${((currentIndex + 1) / section.questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-8 mb-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {currentQuestion.text}
          </h2>
          {currentQuestion.difficulty && (
            <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${
              currentQuestion.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
              currentQuestion.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {currentQuestion.difficulty}
            </span>
          )}
        </div>

        <div className="space-y-4">
          <button
            onClick={() => handleAnswer('known')}
            className="w-full flex items-center justify-between p-6 bg-green-50 hover:bg-green-100 border-2 border-green-200 hover:border-green-400 rounded-xl transition-all group"
          >
            <div className="flex items-center gap-4">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <div className="text-left">
                <div className="font-semibold text-gray-900 mb-1">I know this</div>
                <div className="text-sm text-gray-600">I can answer this question confidently</div>
              </div>
            </div>
          </button>

          <button
            onClick={() => handleAnswer('unknown')}
            className="w-full flex items-center justify-between p-6 bg-red-50 hover:bg-red-100 border-2 border-red-200 hover:border-red-400 rounded-xl transition-all group"
          >
            <div className="flex items-center gap-4">
              <XCircle className="w-6 h-6 text-red-600" />
              <div className="text-left">
                <div className="font-semibold text-gray-900 mb-1">Need to review</div>
                <div className="text-sm text-gray-600">I need to study this topic more</div>
              </div>
            </div>
          </button>
        </div>
      </div>

      <button
        onClick={() => {
          setQuizCompleted(true);
        }}
        className="w-full px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold transition-colors"
      >
        End Quiz
      </button>
    </div>
  );
}
