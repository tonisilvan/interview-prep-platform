'use client';

import { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { Volume2, VolumeX, Pause, Play, Gauge } from 'lucide-react';

interface LessonContentProps {
  content: string;
  title: string;
}

export default function LessonContent({ content, title }: LessonContentProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [currentWordIndex, setCurrentWordIndex] = useState(-1);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [speechRate, setSpeechRate] = useState(0.95);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const wordsRef = useRef<string[]>([]);
  const textNodesRef = useRef<Text[]>([]);

  useEffect(() => {
    setSpeechSupported('speechSynthesis' in window);
    
    // Load available voices
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      setAvailableVoices(voices);
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const cleanTextForSpeech = (text: string): string => {
    return text
      .replace(/#{1,6}\s/g, '') // Remove markdown headers
      .replace(/\*\*(.+?)\*\*/g, '$1') // Remove bold
      .replace(/\*(.+?)\*/g, '$1') // Remove italic
      .replace(/`{1,3}[^`]*`{1,3}/g, 'code example') // Replace code blocks
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // Remove links but keep text
      .replace(/[-*]\s/g, '') // Remove list markers
      .replace(/\n{3,}/g, '\n\n') // Normalize line breaks
      .trim();
  };

  const getReadingProgress = () => {
    if (!isSpeaking || currentWordIndex < 0 || wordsRef.current.length === 0) {
      return 0;
    }
    return (currentWordIndex / wordsRef.current.length) * 100;
  };

  const getBestVoice = (): SpeechSynthesisVoice | null => {
    // Prefer natural-sounding English voices
    const preferredVoices = [
      'Samantha', // macOS - very natural
      'Google US English', // Chrome
      'Microsoft Zira', // Windows
      'Karen', // macOS
      'Daniel', // macOS male
      'Alex', // macOS male
    ];

    // Try to find a preferred voice
    for (const voiceName of preferredVoices) {
      const voice = availableVoices.find(v => v.name.includes(voiceName));
      if (voice) return voice;
    }

    // Fallback to any English voice
    const englishVoice = availableVoices.find(v => 
      v.lang.startsWith('en') && v.name.toLowerCase().includes('female')
    );
    if (englishVoice) return englishVoice;

    // Last resort: any English voice
    return availableVoices.find(v => v.lang.startsWith('en')) || null;
  };

  const handleSpeak = () => {
    if (!speechSupported) {
      alert('Text-to-speech is not supported in your browser');
      return;
    }

    const synth = window.speechSynthesis;

    if (isSpeaking && !isPaused) {
      synth.pause();
      setIsPaused(true);
      return;
    }

    if (isPaused) {
      synth.resume();
      setIsPaused(false);
      return;
    }

    synth.cancel();
    setCurrentWordIndex(-1);

    const textToSpeak = `${title}. ${cleanTextForSpeech(content)}`;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utteranceRef.current = utterance;
    
    // Use better voice
    const bestVoice = getBestVoice();
    if (bestVoice) {
      utterance.voice = bestVoice;
    }
    
    utterance.rate = speechRate;
    utterance.pitch = 1;
    utterance.volume = 1;
    utterance.lang = 'en-US';

    // Store words for tracking
    wordsRef.current = textToSpeak.split(/\s+/).filter(w => w.trim());
    
    // Track word boundaries for highlighting
    let wordCount = 0;
    utterance.onboundary = (event) => {
      if (event.name === 'word') {
        setCurrentWordIndex(wordCount);
        setCurrentCharIndex(event.charIndex);
        wordCount++;
        
        // Auto-scroll to keep current word visible
        if (contentRef.current) {
          const scrollableParent = contentRef.current;
          const range = document.createRange();
          const selection = window.getSelection();
          
          // Find the text node and position
          const textContent = textToSpeak;
          const currentChar = event.charIndex;
          
          // Scroll to keep highlighted text visible
          setTimeout(() => {
            const highlightedElement = contentRef.current?.querySelector('.reading-highlight');
            if (highlightedElement) {
              highlightedElement.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
              });
            }
          }, 50);
        }
      }
    };

    utterance.onstart = () => {
      setIsSpeaking(true);
      setIsPaused(false);
      setCurrentWordIndex(0);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
      setCurrentWordIndex(-1);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setIsPaused(false);
      setCurrentWordIndex(-1);
    };

    synth.speak(utterance);
  };

  const handleStop = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
      setCurrentWordIndex(-1);
    }
  };

  // Split content into sentences for better highlighting
  const highlightContent = (text: string) => {
    if (!isSpeaking || currentCharIndex < 0) return text;
    
    const cleanedText = `${title}. ${cleanTextForSpeech(content)}`;
    const words = cleanedText.split(/\s+/);
    let charCount = 0;
    let currentWordIdx = -1;
    
    // Find which word we're currently on
    for (let i = 0; i < words.length; i++) {
      if (charCount <= currentCharIndex && currentCharIndex < charCount + words[i].length + 1) {
        currentWordIdx = i;
        break;
      }
      charCount += words[i].length + 1; // +1 for space
    }
    
    return text;
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* Sticky header with controls */}
      <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-bold text-white">📖 Lesson Content</h2>
          
          {speechSupported && (
          <div className="flex gap-2">
            {isSpeaking && (
              <button
                onClick={handleStop}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg font-semibold transition-colors"
              >
                <VolumeX className="w-5 h-5" />
                Stop
              </button>
            )}
            <button
              onClick={handleSpeak}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors ${
                isSpeaking
                  ? 'bg-white/20 hover:bg-white/30 text-white'
                  : 'bg-white text-blue-600 hover:bg-blue-50'
              }`}
            >
              {isSpeaking ? (
                isPaused ? (
                  <>
                    <Play className="w-5 h-5" />
                    Resume
                  </>
                ) : (
                  <>
                    <Pause className="w-5 h-5" />
                    Pause
                  </>
                )
              ) : (
                <>
                  <Volume2 className="w-5 h-5" />
                  Read Aloud
                </>
              )}
            </button>
          </div>
          )}
        </div>
        
        {/* Speed control */}
        {speechSupported && (
          <div className="mt-3 flex items-center gap-3">
            <Gauge className="w-4 h-4 text-white/80" />
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={speechRate}
              onChange={(e) => {
                const newRate = parseFloat(e.target.value);
                setSpeechRate(newRate);
                if (isSpeaking && utteranceRef.current) {
                  // Need to restart with new rate
                  window.speechSynthesis.cancel();
                  handleSpeak();
                }
              }}
              className="flex-1 h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, white ${((speechRate - 0.5) / 1.5) * 100}%, rgba(255,255,255,0.2) ${((speechRate - 0.5) / 1.5) * 100}%)`
              }}
            />
            <span className="text-white/90 text-sm font-mono min-w-[3rem] text-right">{speechRate.toFixed(1)}x</span>
          </div>
        )}
        
        {isSpeaking && (
          <div className="mt-3">
            <div className="flex items-center justify-between text-white/90 text-sm mb-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <span>{isPaused ? 'Paused' : 'Reading aloud...'}</span>
              </div>
              <span className="font-mono">{Math.round(getReadingProgress())}%</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
              <div
                className="bg-white h-full transition-all duration-300 ease-linear rounded-full"
                style={{ width: `${getReadingProgress()}%` }}
              />
            </div>
          </div>
        )}
      </div>

      <div 
        ref={contentRef}
        className={`p-8 prose prose-lg max-w-none max-h-[600px] overflow-y-auto transition-all ${
          isSpeaking ? 'bg-blue-50/30' : ''
        }`}
      >
        <ReactMarkdown
          components={{
            h1: ({ children }) => (
              <h1 className="text-3xl font-bold text-gray-900 mb-4 mt-8 first:mt-0">
                {children}
              </h1>
            ),
            h2: ({ children }) => (
              <h2 className="text-2xl font-bold text-gray-900 mb-3 mt-6">
                {children}
              </h2>
            ),
            h3: ({ children }) => (
              <h3 className="text-xl font-bold text-gray-900 mb-2 mt-4">
                {children}
              </h3>
            ),
            p: ({ children }) => {
              // Convert children to string to check if it contains current word
              const textContent = String(children);
              const cleanedFullText = `${title}. ${cleanTextForSpeech(content)}`;
              const cleanedParagraph = cleanTextForSpeech(textContent);
              
              // Find if current reading position is within this paragraph
              let isCurrentParagraph = false;
              if (isSpeaking && currentCharIndex >= 0) {
                const paragraphStart = cleanedFullText.indexOf(cleanedParagraph);
                const paragraphEnd = paragraphStart + cleanedParagraph.length;
                isCurrentParagraph = currentCharIndex >= paragraphStart && currentCharIndex <= paragraphEnd;
              }
              
              return (
                <p className={`text-gray-700 mb-4 leading-relaxed transition-all duration-200 ${
                  isCurrentParagraph ? 'reading-highlight bg-gradient-to-r from-yellow-100 via-yellow-50 to-transparent px-4 py-3 rounded-lg border-l-4 border-yellow-500 shadow-sm' : ''
                }`}>
                  {children}
                </p>
              );
            },
            ul: ({ children }) => (
              <ul className="list-disc list-inside mb-4 space-y-2 text-gray-700">
                {children}
              </ul>
            ),
            ol: ({ children }) => (
              <ol className="list-decimal list-inside mb-4 space-y-2 text-gray-700">
                {children}
              </ol>
            ),
            li: ({ children }) => (
              <li className="ml-4">{children}</li>
            ),
            code: ({ className, children }) => {
              const isInline = !className;
              return isInline ? (
                <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded text-sm font-mono">
                  {children}
                </code>
              ) : (
                <code className="block bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm font-mono mb-4">
                  {children}
                </code>
              );
            },
            strong: ({ children }) => (
              <strong className="font-bold text-gray-900">{children}</strong>
            ),
            blockquote: ({ children }) => (
              <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-600 my-4">
                {children}
              </blockquote>
            ),
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
}
