'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { getSectionById } from '@/lib/data/sections';
import { useProgress } from '@/lib/hooks/useProgress';
import { ArrowLeft, CheckCircle2, Circle, BookOpen, HelpCircle } from 'lucide-react';
import { notFound } from 'next/navigation';
import LessonContent from '@/components/LessonContent';
import VoiceAnswer from '@/components/VoiceAnswer';

export default function SectionStudyPage({ 
  params 
}: { 
  params: Promise<{ sectionId: string }> 
}) {
  const { sectionId } = use(params);
  const section = getSectionById(sectionId);
  const { progress, toggleQuestion, isLoaded } = useProgress();
  const [activeTab, setActiveTab] = useState<'lesson' | 'questions'>('lesson');
  const [expandedQuestionId, setExpandedQuestionId] = useState<string | null>(null);

  if (!section) {
    notFound();
  }

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const completedCount = section.questions.filter(q => 
    progress.completedQuestions.has(q.id)
  ).length;
  const percentage = section.questions.length > 0
    ? Math.round((completedCount / section.questions.length) * 100)
    : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/study"
        className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Study Mode
      </Link>

      <div className="bg-white rounded-xl border border-gray-200 p-8 mb-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {section.title}
            </h1>
            <p className="text-gray-600">{section.description}</p>
          </div>
          <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
            section.phase === 1 ? 'bg-red-100 text-red-800' :
            section.phase === 2 ? 'bg-yellow-100 text-yellow-800' :
            'bg-blue-100 text-blue-800'
          }`}>
            {section.phaseLabel}
          </span>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
          <span>{section.questions.length} questions</span>
          <span>•</span>
          <span>{section.topics.length} topics</span>
          <span>•</span>
          <span className="font-semibold text-blue-600">{percentage}% complete</span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-blue-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 mb-8">
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('lesson')}
            className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 font-semibold transition-colors ${
              activeTab === 'lesson'
                ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            Lesson Content
          </button>
          <button
            onClick={() => setActiveTab('questions')}
            className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 font-semibold transition-colors ${
              activeTab === 'questions'
                ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <HelpCircle className="w-5 h-5" />
            Practice Questions ({completedCount}/{section.questions.length})
          </button>
        </div>

        <div className="p-8">
          {activeTab === 'lesson' ? (
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">📋 Topics Covered</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
                  {section.topics.map((topic, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        const element = document.getElementById('lesson-content');
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                      className="flex items-center text-sm text-gray-700 bg-gray-50 hover:bg-blue-50 hover:border-blue-300 border border-transparent rounded-lg px-3 py-2 transition-all cursor-pointer text-left"
                    >
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-2 flex-shrink-0"></span>
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              <div id="lesson-content">
                <LessonContent content={section.content} title={section.title} />
              </div>

              <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="font-semibold text-blue-900 mb-2">✅ Ready to practice?</h3>
                <p className="text-blue-700 mb-4">
                  Once you've reviewed the lesson content, test your knowledge with practice questions.
                </p>
                <button
                  onClick={() => setActiveTab('questions')}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
                >
                  Go to Practice Questions
                </button>
              </div>
            </div>
          ) : (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">💡 Practice Questions</h2>
              <div className="space-y-4">
                {section.questions.map((question) => {
                  const isCompleted = progress.completedQuestions.has(question.id);
                  const isExpanded = expandedQuestionId === question.id;
                  
                  return (
                    <div key={question.id} className="space-y-3">
                      <div
                        className={`flex items-start gap-4 p-4 rounded-lg border-2 transition-all ${
                          isCompleted
                            ? 'bg-green-50 border-green-500'
                            : 'bg-white border-gray-200 hover:border-blue-500'
                        }`}
                      >
                        <button
                          className="flex-shrink-0 mt-0.5"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleQuestion(question.id);
                          }}
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="w-6 h-6 text-green-600" />
                          ) : (
                            <Circle className="w-6 h-6 text-gray-400" />
                          )}
                        </button>
                        
                        <div className="flex-1">
                          <p className={`text-base mb-3 ${
                            isCompleted ? 'text-gray-700' : 'text-gray-900'
                          }`}>
                            {question.text}
                          </p>
                          
                          <div className="flex items-center gap-2">
                            {question.difficulty && (
                              <span className={`inline-block text-xs font-semibold px-2 py-1 rounded ${
                                question.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                                question.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-red-100 text-red-800'
                              }`}>
                                {question.difficulty}
                              </span>
                            )}
                            
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setExpandedQuestionId(isExpanded ? null : question.id);
                              }}
                              className="text-sm font-semibold text-blue-600 hover:text-blue-700 px-3 py-1 rounded hover:bg-blue-50 transition-colors"
                            >
                              {isExpanded ? '🎤 Hide Voice Practice' : '🎤 Practice with Voice'}
                            </button>
                          </div>
                        </div>
                      </div>
                      
                      {isExpanded && (
                        <div className="ml-10">
                          <VoiceAnswer
                            question={question.text}
                            questionId={question.id}
                            context={section.title}
                            onEvaluationComplete={(score) => {
                              if (score >= 5) {
                                toggleQuestion(question.id);
                              }
                            }}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 flex gap-4">
        <Link
          href={`/flashcards/${sectionId}`}
          className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg text-center transition-colors"
        >
          Practice with Flashcards
        </Link>
        <Link
          href={`/quiz/${sectionId}`}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg text-center transition-colors"
        >
          Take Quiz
        </Link>
      </div>
    </div>
  );
}
