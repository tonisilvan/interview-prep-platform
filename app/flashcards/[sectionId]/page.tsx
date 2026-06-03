'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { getSectionById } from '@/lib/data/sections';
import { useProgress } from '@/lib/hooks/useProgress';
import { ArrowLeft, RotateCcw, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { notFound } from 'next/navigation';

export default function FlashcardsSection({ 
  params 
}: { 
  params: Promise<{ sectionId: string }> 
}) {
  const { sectionId } = use(params);
  const section = getSectionById(sectionId);
  const { toggleQuestion, progress, isLoaded } = useProgress();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showFullAnswer, setShowFullAnswer] = useState(false);

  if (!section) {
    notFound();
  }

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  const currentQuestion = section.questions[currentIndex];
  const isCompleted = progress.completedQuestions.has(currentQuestion.id);

  const handleNext = () => {
    if (currentIndex < section.questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    setShowFullAnswer(false);
  };

  const handleShowFullAnswer = () => {
    setShowFullAnswer(true);
  };

  const handleMarkComplete = () => {
    toggleQuestion(currentQuestion.id);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/flashcards"
        className="inline-flex items-center text-purple-600 hover:text-purple-700 mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Flashcards
      </Link>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-900">{section.title}</h1>
          <span className="text-sm text-gray-600">
            {currentIndex + 1} / {section.questions.length}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-purple-600 h-2 rounded-full transition-all"
            style={{ width: `${((currentIndex + 1) / section.questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="perspective-1000 mb-8">
        <div
          onClick={handleFlip}
          className={`relative w-full h-96 cursor-pointer transition-transform duration-500 transform-style-3d ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            className={`absolute w-full h-full bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-8 flex flex-col items-center justify-center text-white shadow-xl ${
              isFlipped ? 'invisible' : 'visible'
            }`}
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="text-sm font-semibold mb-4 opacity-90">QUESTION</div>
            <p className="text-2xl font-bold text-center">{currentQuestion.text}</p>
            <div className="mt-8 text-sm opacity-75">Click to reveal answer</div>
          </div>

          <div
            className={`absolute w-full h-full bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl p-8 flex flex-col items-center justify-center text-white shadow-xl ${
              isFlipped ? 'visible' : 'invisible'
            }`}
            style={{ 
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)'
            }}
          >
            {!showFullAnswer ? (
              <>
                <div className="text-sm font-semibold mb-4 opacity-90">HINT</div>
                <p className="text-lg text-center mb-6">
                  {currentQuestion.hint || 'Think about this question and try to recall the answer'}
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleShowFullAnswer();
                  }}
                  className="px-6 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg font-semibold transition-colors"
                >
                  Show Full Answer
                </button>
                <div className="mt-6 text-sm opacity-75">Click card to see question again</div>
              </>
            ) : (
              <>
                <div className="text-sm font-semibold mb-4 opacity-90">ANSWER</div>
                <p className="text-lg text-center">
                  {currentQuestion.answer || 'Think about your answer and compare with your notes'}
                </p>
                <div className="mt-8 text-sm opacity-75">Click to see question again</div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          Previous
        </button>

        <button
          onClick={handleMarkComplete}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
            isCompleted
              ? 'bg-green-100 text-green-700 border-2 border-green-500'
              : 'bg-purple-600 text-white hover:bg-purple-700'
          }`}
        >
          <CheckCircle className="w-5 h-5" />
          {isCompleted ? 'Completed' : 'Mark as Known'}
        </button>

        <button
          onClick={handleNext}
          disabled={currentIndex === section.questions.length - 1}
          className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Next
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => {
            setCurrentIndex(0);
            setIsFlipped(false);
          }}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white border-2 border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <RotateCcw className="w-5 h-5" />
          Restart
        </button>
        <Link
          href={`/quiz/${sectionId}`}
          className="flex-1 text-center px-4 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
        >
          Take Quiz
        </Link>
      </div>

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}
