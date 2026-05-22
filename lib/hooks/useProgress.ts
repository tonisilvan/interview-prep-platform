'use client';

import { useState, useEffect } from 'react';

export interface Progress {
  completedQuestions: Set<string>;
  sectionProgress: Record<string, number>;
  lastStudied: Record<string, number>;
  studyStreak: number;
  totalStudyTime: number;
}

const STORAGE_KEY = 'interview-prep-progress';

export function useProgress() {
  const [progress, setProgress] = useState<Progress>({
    completedQuestions: new Set(),
    sectionProgress: {},
    lastStudied: {},
    studyStreak: 0,
    totalStudyTime: 0,
  });

  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setProgress({
          ...parsed,
          completedQuestions: new Set(parsed.completedQuestions || []),
        });
      } catch (e) {
        console.error('Failed to parse progress', e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      const toStore = {
        ...progress,
        completedQuestions: Array.from(progress.completedQuestions),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
    }
  }, [progress, isLoaded]);

  const markQuestionComplete = (questionId: string) => {
    setProgress((prev) => ({
      ...prev,
      completedQuestions: new Set([...prev.completedQuestions, questionId]),
    }));
  };

  const markQuestionIncomplete = (questionId: string) => {
    setProgress((prev) => {
      const newSet = new Set(prev.completedQuestions);
      newSet.delete(questionId);
      return {
        ...prev,
        completedQuestions: newSet,
      };
    });
  };

  const toggleQuestion = (questionId: string) => {
    if (progress.completedQuestions.has(questionId)) {
      markQuestionIncomplete(questionId);
    } else {
      markQuestionComplete(questionId);
    }
  };

  const updateSectionProgress = (sectionId: string, percentage: number) => {
    setProgress((prev) => ({
      ...prev,
      sectionProgress: {
        ...prev.sectionProgress,
        [sectionId]: percentage,
      },
      lastStudied: {
        ...prev.lastStudied,
        [sectionId]: Date.now(),
      },
    }));
  };

  const resetProgress = () => {
    setProgress({
      completedQuestions: new Set(),
      sectionProgress: {},
      lastStudied: {},
      studyStreak: 0,
      totalStudyTime: 0,
    });
    localStorage.removeItem(STORAGE_KEY);
  };

  const getCompletionPercentage = (totalQuestions: number): number => {
    if (totalQuestions === 0) return 0;
    return Math.round((progress.completedQuestions.size / totalQuestions) * 100);
  };

  return {
    progress,
    isLoaded,
    markQuestionComplete,
    markQuestionIncomplete,
    toggleQuestion,
    updateSectionProgress,
    resetProgress,
    getCompletionPercentage,
  };
}
