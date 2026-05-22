export interface Question {
  id: string;
  text: string;
  answer?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface Section {
  id: string;
  title: string;
  phase: 1 | 2 | 3;
  phaseLabel: string;
  description: string;
  topics: string[];
  questions: Question[];
  content: string;
}
