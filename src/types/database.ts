export type LevelCode = 'A1' | 'A2' | 'B1' | 'B1+' | 'B2' | 'C1';

export type SkillType = 
  | 'Vocabulary' 
  | 'Grammar' 
  | 'Reading' 
  | 'Listening' 
  | 'Speaking' 
  | 'Writing' 
  | 'Video' 
  | 'Review' 
  | 'Test';

export type ExerciseType = 
  | 'MULTIPLE_CHOICE'
  | 'FILL_BLANKS'
  | 'TRUE_FALSE'
  | 'MATCHING'
  | 'DRAG_DROP'
  | 'SENTENCE_ORDERING'
  | 'LISTENING'
  | 'DICTATION'
  | 'READING'
  | 'SPEAKING'
  | 'WRITING';

export interface Level {
  id: string;
  code: LevelCode;
  title: string;
  description: string;
  order: number;
  icon: string;
  unitCount: number;
}

export interface Unit {
  id: string;
  levelId: string;
  unitNumber: number;
  title: string;
  description: string;
  summary: string;
  order: number;
}

export interface Lesson {
  id: string;
  unitId: string;
  lessonNumber: number;
  title: string;
  type: 'VOCAB' | 'GRAMMAR' | 'SKILLS' | 'REVIEW';
  order: number;
}

export interface Section {
  id: string;
  lessonId: string;
  title: string;
  type: string;
  order: number;
}

export interface Exercise {
  id: string;
  sectionId?: string;
  unitId: string;
  lessonId: string;
  exerciseNumber: string;
  instruction: string;
  type: ExerciseType;
  content?: any; // Type-specific payload
  answer: any;
  explanation?: string;
  imageUrl?: string;
  audioUrl?: string;
  transcript?: string;
  speakingPrompt?: {
    topic: string;
    questions: string[];
    targetVocabulary: string[];
    suggestedGrammar: string;
    aiRole: 'AI Partner' | 'AI Teacher' | 'AI Examiner';
    systemPromptTemplate: string;
  };
  order: number;
}

export interface VocabularyItem {
  id: string;
  unitId: string;
  lessonId: string;
  word: string;
  phonetic: string;
  translation: string;
  partOfSpeech: string;
  audioUrl?: string;
  exampleSentence: string;
  imageUrl?: string;
}

export interface UnitVideo {
  id: string;
  unitId: string;
  lessonId?: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  transcript: string;
  duration: string;
  order: number;
}

export interface UnitChecklistItem {
  id: string;
  unitId: string;
  category: SkillType;
  title: string;
  exerciseId?: string;
  isRequired: boolean;
  isCompleted: boolean;
}

export interface UserProgressState {
  currentLevelId: string;
  currentUnitId: string;
  currentLessonId: string;
  completedExerciseIds: string[];
  completedVideoIds: string[];
  completedChecklistIds: string[];
  testScores: Record<string, { score: number; total: number; date: string }>;
  skillProgress: Record<SkillType, number>; // Percentage 0-100
}
