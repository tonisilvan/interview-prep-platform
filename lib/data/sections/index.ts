import { Section } from '../types';
import { javacoreSection } from './java-core';
import { springSection } from './spring';
import { architectureSection } from './architecture';
import { reactSection } from './react';
import { kafkaSection } from './kafka';
import { awsSection } from './aws';
import { dockerSection } from './docker';
import { observabilitySection } from './observability';
import { testingSection } from './testing';
import { databasesSection } from './databases';
import { aiSection } from './ai';
import { agileSection } from './agile';
import { leadershipSection } from './leadership';
import { securitySection } from './security';
import { behaviouralSection } from './behavioural';

export const sections: Section[] = [
  javacoreSection,
  springSection,
  architectureSection,
  reactSection,
  kafkaSection,
  awsSection,
  dockerSection,
  observabilitySection,
  testingSection,
  databasesSection,
  aiSection,
  agileSection,
  leadershipSection,
  securitySection,
  behaviouralSection,
];

// Helper functions
export const getSectionById = (id: string): Section | undefined => {
  return sections.find(section => section.id === id);
};

export const getSectionsByPhase = (phase: 1 | 2 | 3): Section[] => {
  return sections.filter(section => section.phase === phase);
};

export const getSectionTitles = (): string[] => {
  return sections.map(section => section.title);
};

export const getTotalQuestions = (): number => {
  return sections.reduce((total, section) => total + section.questions.length, 0);
};
