import Link from 'next/link';
import { sections } from '@/lib/data/sections';
import { Brain } from 'lucide-react';

export default function FlashcardsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2 flex items-center">
          <Brain className="w-10 h-10 mr-3 text-purple-600" />
          Flashcards Mode
        </h1>
        <p className="text-lg text-gray-600">
          Practice with interactive flashcards and spaced repetition
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((section) => (
          <Link
            key={section.id}
            href={`/flashcards/${section.id}`}
            className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-purple-500 hover:shadow-lg transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-xl font-bold text-gray-900">{section.title}</h3>
              <span className={`text-xs font-semibold px-2 py-1 rounded ${
                section.phase === 1 ? 'bg-red-100 text-red-800' :
                section.phase === 2 ? 'bg-yellow-100 text-yellow-800' :
                'bg-blue-100 text-blue-800'
              }`}>
                Fase {section.phase}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-4">{section.description}</p>
            <div className="text-sm text-gray-500">
              {section.questions.length} flashcards
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
