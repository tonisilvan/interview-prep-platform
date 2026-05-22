'use client';

import Link from 'next/link';
import { sections, getTotalQuestions } from '@/lib/data/sections';
import { useProgress } from '@/lib/hooks/useProgress';
import { BookOpen, Brain, FileQuestion, TrendingUp, Target, Award } from 'lucide-react';

export default function Dashboard() {
  const { progress, getCompletionPercentage, isLoaded } = useProgress();
  
  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const totalQuestions = getTotalQuestions();
  const completionPercentage = getCompletionPercentage(totalQuestions);
  
  const phase1Sections = sections.filter(s => s.phase === 1);
  const phase2Sections = sections.filter(s => s.phase === 2);
  const phase3Sections = sections.filter(s => s.phase === 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Interview Prep Platform
        </h1>
        <p className="text-lg text-gray-600">
          Senior Software Engineer / Team Lead Study Guide
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Target className="w-8 h-8" />
            <span className="text-3xl font-bold">{completionPercentage}%</span>
          </div>
          <h3 className="text-lg font-semibold mb-1">Overall Progress</h3>
          <p className="text-blue-100 text-sm">
            {progress.completedQuestions.size} of {totalQuestions} questions
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8" />
            <span className="text-3xl font-bold">{sections.length}</span>
          </div>
          <h3 className="text-lg font-semibold mb-1">Total Sections</h3>
          <p className="text-purple-100 text-sm">
            Covering all key topics
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Award className="w-8 h-8" />
            <span className="text-3xl font-bold">
              {Object.keys(progress.sectionProgress).length}
            </span>
          </div>
          <h3 className="text-lg font-semibold mb-1">Sections Started</h3>
          <p className="text-green-100 text-sm">
            Keep up the momentum!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Link
          href="/study"
          className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all group"
        >
          <BookOpen className="w-12 h-12 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Study Mode</h3>
          <p className="text-gray-600">
            Learn concepts with detailed explanations and examples
          </p>
        </Link>

        <Link
          href="/flashcards"
          className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-purple-500 hover:shadow-lg transition-all group"
        >
          <Brain className="w-12 h-12 text-purple-600 mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Flashcards</h3>
          <p className="text-gray-600">
            Practice with interactive flashcards and spaced repetition
          </p>
        </Link>

        <Link
          href="/quiz"
          className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-green-500 hover:shadow-lg transition-all group"
        >
          <FileQuestion className="w-12 h-12 text-green-600 mb-4 group-hover:scale-110 transition-transform" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Quiz Mode</h3>
          <p className="text-gray-600">
            Test your knowledge with timed quizzes and instant feedback
          </p>
        </Link>
      </div>

      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-red-100 text-red-800 text-sm font-semibold px-3 py-1 rounded-full mr-3">
              Phase 1
            </span>
            Essential Foundation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {phase1Sections.map((section) => {
              const sectionQuestions = section.questions.length;
              const completed = section.questions.filter(q => 
                progress.completedQuestions.has(q.id)
              ).length;
              const percentage = sectionQuestions > 0 
                ? Math.round((completed / sectionQuestions) * 100) 
                : 0;

              return (
                <Link
                  key={section.id}
                  href={`/study/${section.id}`}
                  className="bg-white rounded-lg p-5 border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all"
                >
                  <h3 className="font-semibold text-gray-900 mb-2">{section.title}</h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {section.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">{sectionQuestions} questions</span>
                    <span className={`font-semibold ${percentage > 0 ? 'text-blue-600' : 'text-gray-400'}`}>
                      {percentage}%
                    </span>
                  </div>
                  <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-yellow-100 text-yellow-800 text-sm font-semibold px-3 py-1 rounded-full mr-3">
              Phase 2
            </span>
            Technical Differentiators
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {phase2Sections.map((section) => {
              const sectionQuestions = section.questions.length;
              const completed = section.questions.filter(q => 
                progress.completedQuestions.has(q.id)
              ).length;
              const percentage = sectionQuestions > 0 
                ? Math.round((completed / sectionQuestions) * 100) 
                : 0;

              return (
                <Link
                  key={section.id}
                  href={`/study/${section.id}`}
                  className="bg-white rounded-lg p-5 border border-gray-200 hover:border-yellow-500 hover:shadow-md transition-all"
                >
                  <h3 className="font-semibold text-gray-900 mb-2">{section.title}</h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {section.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">{sectionQuestions} questions</span>
                    <span className={`font-semibold ${percentage > 0 ? 'text-yellow-600' : 'text-gray-400'}`}>
                      {percentage}%
                    </span>
                  </div>
                  <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-yellow-600 h-2 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full mr-3">
              Phase 3
            </span>
            Complete Profile
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {phase3Sections.map((section) => {
              const sectionQuestions = section.questions.length;
              const completed = section.questions.filter(q => 
                progress.completedQuestions.has(q.id)
              ).length;
              const percentage = sectionQuestions > 0 
                ? Math.round((completed / sectionQuestions) * 100) 
                : 0;

              return (
                <Link
                  key={section.id}
                  href={`/study/${section.id}`}
                  className="bg-white rounded-lg p-5 border border-gray-200 hover:border-indigo-500 hover:shadow-md transition-all"
                >
                  <h3 className="font-semibold text-gray-900 mb-2">{section.title}</h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {section.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">{sectionQuestions} questions</span>
                    <span className={`font-semibold ${percentage > 0 ? 'text-indigo-600' : 'text-gray-400'}`}>
                      {percentage}%
                    </span>
                  </div>
                  <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-indigo-600 h-2 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
