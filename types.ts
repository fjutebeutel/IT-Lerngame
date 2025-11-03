import React from 'react';

export enum Screen {
  HOME = 'HOME',
  TOPIC_SELECTION = 'TOPIC_SELECTION',
  LEARNING = 'LEARNING',
  QUIZ = 'QUIZ',
  RESULTS = 'RESULTS',
  LEARN_HUB = 'LEARN_HUB',
  ACHIEVEMENTS = 'ACHIEVEMENTS',
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export type TopicCategory = 'Netzwerk' | 'Sicherheit' | 'Betriebssysteme';

// Content Blocks for Learn Hub
interface ContentBlockBase {
    type: string;
}

export interface HeadingBlock extends ContentBlockBase {
    type: 'heading';
    text: string;
}

export interface ParagraphBlock extends ContentBlockBase {
    type: 'paragraph';
    text: string;
}

export interface DiagramBlock extends ContentBlockBase {
    type: 'diagram';
    Diagram: React.FC;
}

export type ContentBlock = HeadingBlock | ParagraphBlock | DiagramBlock;

export interface Topic {
  id: string;
  title: string;
  description: string;
  category: TopicCategory;
  Icon: React.FC<{ className?: string }>;
  contentBlocks: ContentBlock[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  Icon: React.FC<{ className?: string }>;
}