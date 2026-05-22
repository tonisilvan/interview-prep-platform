'use client';

import { useState, useRef, useEffect } from 'react';
import { Mic, Square, Loader2, CheckCircle, XCircle } from 'lucide-react';

interface VoiceAnswerProps {
  question: string;
  questionId: string;
  context?: string;
  onEvaluationComplete?: (score: number) => void;
}

interface Evaluation {
  score: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
  modelAnswer: string;
}

export default function VoiceAnswer({ 
  question, 
  questionId, 
  context,
  onEvaluationComplete 
}: VoiceAnswerProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null);
  const [error, setError] = useState('');
  const [attemptCount, setAttemptCount] = useState(0);
  const [previousScore, setPreviousScore] = useState(0);
  const [showModelAnswer, setShowModelAnswer] = useState(true);
  
  const recognitionRef = useRef<any>(null);
  const finalTranscriptRef = useRef('');

  useEffect(() => {
    // Check if browser supports speech recognition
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
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              finalTranscript += transcript + ' ';
            } else {
              interimTranscript += transcript;
            }
          }

          finalTranscriptRef.current = finalTranscript;
          setTranscript(finalTranscript + interimTranscript);
        };

        recognition.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setError('Error recording audio. Please try again.');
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

  const startRecording = () => {
    if (!recognitionRef.current) {
      setError('Speech recognition not supported in your browser');
      return;
    }

    setError('');
    setTranscript('');
    // Don't clear evaluation yet - keep model answer visible
    finalTranscriptRef.current = '';
    
    try {
      recognitionRef.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error starting recording:', error);
      setError('Failed to start recording');
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  };

  const evaluateAnswer = async () => {
    if (!transcript.trim()) {
      setError('Please record an answer first');
      return;
    }

    setIsProcessing(true);
    setError('');

    try {
      const response = await fetch('/api/evaluate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question,
          answer: transcript,
          context,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to evaluate answer');
      }

      const result: Evaluation = await response.json();
      setEvaluation(result);
      setAttemptCount(prev => prev + 1);
      
      // Hide model answer if score improved significantly or reached 5+
      if (result.score >= 5 || (previousScore > 0 && result.score > previousScore + 1)) {
        setShowModelAnswer(false);
      } else {
        setShowModelAnswer(true);
      }
      
      setPreviousScore(result.score);
      
      if (onEvaluationComplete) {
        onEvaluationComplete(result.score);
      }
    } catch (error) {
      console.error('Evaluation error:', error);
      setError('Failed to evaluate answer. Please check your API key configuration.');
    } finally {
      setIsProcessing(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 9) return 'text-green-600 bg-green-50 border-green-500';
    if (score >= 7) return 'text-blue-600 bg-blue-50 border-blue-500';
    if (score >= 5) return 'text-yellow-600 bg-yellow-50 border-yellow-500';
    return 'text-red-600 bg-red-50 border-red-500';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 9) return 'Excellent';
    if (score >= 7) return 'Good';
    if (score >= 5) return 'Fair';
    return 'Needs Improvement';
  };

  return (
    <div className="bg-white rounded-xl border-2 border-gray-200 p-6 space-y-4">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-2">🎤 Practice with Voice</h3>
          <p className="text-sm text-gray-600 mb-4">{question}</p>
        </div>
      </div>

      {/* Recording Controls */}
      <div className="flex gap-3">
        {!isRecording ? (
          <button
            onClick={startRecording}
            disabled={isProcessing}
            className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white font-semibold rounded-lg transition-colors"
          >
            <Mic className="w-5 h-5" />
            Start Recording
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

        {transcript && !isRecording && (
          <button
            onClick={evaluateAnswer}
            disabled={isProcessing}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold rounded-lg transition-colors"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Evaluating...
              </>
            ) : (
              <>
                <CheckCircle className="w-5 h-5" />
                Get Feedback
              </>
            )}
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

      {/* Transcript */}
      {transcript && (
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <h4 className="font-semibold text-gray-900 mb-2">Your Answer:</h4>
          <p className="text-gray-700 whitespace-pre-wrap">{transcript}</p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-2 text-red-600 bg-red-50 px-4 py-3 rounded-lg border border-red-200">
          <XCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Evaluation Results */}
      {evaluation && (
        <div className="space-y-4 mt-6 pt-6 border-t-2 border-gray-200">
          {/* Score */}
          <div className={`flex items-center justify-between p-6 rounded-xl border-2 ${getScoreColor(evaluation.score)}`}>
            <div>
              <h4 className="font-bold text-lg mb-1">Your Score</h4>
              <p className="text-sm opacity-80">{getScoreLabel(evaluation.score)}</p>
            </div>
            <div className="text-5xl font-bold">
              {evaluation.score}/10
            </div>
          </div>

          {/* Blocking message if score < 5 */}
          {evaluation.score < 5 && (
            <div className="bg-orange-50 border-2 border-orange-400 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <div className="text-orange-600 text-2xl">🎯</div>
                <div>
                  <h4 className="font-bold text-orange-900 mb-1">Keep Practicing!</h4>
                  <p className="text-orange-800 text-sm">
                    You need a score of <strong>5 or higher</strong> to mark this question as complete. 
                    Review the feedback below and try again!
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Success message if score >= 5 */}
          {evaluation.score >= 5 && (
            <div className="bg-green-50 border-2 border-green-400 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <div className="text-green-600 text-2xl">🎉</div>
                <div>
                  <h4 className="font-bold text-green-900 mb-1">Excellent Work!</h4>
                  <p className="text-green-800 text-sm">
                    Great answer! This question has been marked as complete.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Feedback */}
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <h4 className="font-semibold text-blue-900 mb-2">📝 Overall Feedback</h4>
            <p className="text-blue-800">{evaluation.feedback}</p>
          </div>

          {/* Strengths */}
          {evaluation.strengths && evaluation.strengths.length > 0 && (
            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <h4 className="font-semibold text-green-900 mb-2">✅ Strengths</h4>
              <ul className="space-y-1">
                {evaluation.strengths.map((strength, index) => (
                  <li key={index} className="text-green-800 flex items-start gap-2">
                    <span className="text-green-600 mt-1">•</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Improvements */}
          {evaluation.improvements && evaluation.improvements.length > 0 && (
            <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
              <h4 className="font-semibold text-yellow-900 mb-2">💡 Areas for Improvement</h4>
              <ul className="space-y-1">
                {evaluation.improvements.map((improvement, index) => (
                  <li key={index} className="text-yellow-800 flex items-start gap-2">
                    <span className="text-yellow-600 mt-1">•</span>
                    <span>{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Model Answer (10/10 Example) */}
          {evaluation.modelAnswer && showModelAnswer && (
            <div className="bg-purple-50 rounded-lg p-5 border-2 border-purple-300">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🌟</span>
                <h4 className="font-bold text-purple-900 text-lg">Model Answer (10/10)</h4>
              </div>
              <p className="text-purple-900 leading-relaxed whitespace-pre-wrap">{evaluation.modelAnswer}</p>
              <div className="mt-3 pt-3 border-t border-purple-200">
                <p className="text-sm text-purple-700 italic">
                  💡 Study this answer and try again. It will disappear once you reach 5/10 or improve significantly.
                </p>
              </div>
            </div>
          )}

          {/* Try Again Button */}
          {evaluation.score < 5 && (
            <div className="flex justify-center pt-4">
              <button
                onClick={() => {
                  setTranscript('');
                  setError('');
                  setEvaluation(null); // Clear feedback so user tries from memory
                  finalTranscriptRef.current = '';
                }}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-lg shadow-lg transition-all transform hover:scale-105"
              >
                <Mic className="w-5 h-5" />
                Try Again (Attempt #{attemptCount + 1})
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
