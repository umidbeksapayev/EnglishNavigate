import { Level, Unit, Lesson, Exercise, VocabularyItem, UnitVideo, UnitChecklistItem, UserProgressState, SkillType } from '@/types/database';
import { INITIAL_LEVELS, INITIAL_UNITS, INITIAL_LESSONS, INITIAL_EXERCISES, INITIAL_VOCABULARY, INITIAL_VIDEOS, INITIAL_CHECKLIST } from './seed-data';

const PROGRESS_STORAGE_KEY = 'english_navigate_user_progress_v1';

export class AppStore {
  private static instance: AppStore;

  private levels: Level[] = INITIAL_LEVELS;
  private units: Unit[] = INITIAL_UNITS;
  private lessons: Lesson[] = INITIAL_LESSONS;
  private exercises: Exercise[] = INITIAL_EXERCISES;
  private vocabulary: VocabularyItem[] = INITIAL_VOCABULARY;
  private videos: UnitVideo[] = INITIAL_VIDEOS;
  private checklist: UnitChecklistItem[] = INITIAL_CHECKLIST;

  private progress: UserProgressState = {
    currentLevelId: 'level-b1',
    currentUnitId: 'unit-b1-1',
    currentLessonId: 'lesson-b1-1-1',
    completedExerciseIds: [],
    completedVideoIds: [],
    completedChecklistIds: [],
    testScores: {},
    skillProgress: {
      Vocabulary: 0,
      Grammar: 0,
      Reading: 0,
      Listening: 0,
      Speaking: 0,
      Writing: 0,
      Video: 0,
      Review: 0,
      Test: 0,
    },
  };

  private constructor() {
    this.loadFromLocalStorage();
  }

  public static getInstance(): AppStore {
    if (!AppStore.instance) {
      AppStore.instance = new AppStore();
    }
    return AppStore.instance;
  }

  private loadFromLocalStorage() {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (saved) {
        try {
          this.progress = { ...this.progress, ...JSON.parse(saved) };
        } catch (e) {
          console.error('Failed to parse progress from storage', e);
        }
      }
    }
  }

  private saveToLocalStorage() {
    if (typeof window !== 'undefined') {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(this.progress));
    }
  }

  // Getters
  public getLevels(): Level[] {
    return this.levels;
  }

  public getLevelById(id: string): Level | undefined {
    return this.levels.find((l) => l.id === id);
  }

  public getUnitsByLevel(levelId: string): Unit[] {
    return this.units.filter((u) => u.levelId === levelId);
  }

  public getUnitById(id: string): Unit | undefined {
    return this.units.find((u) => u.id === id);
  }

  public getLessonsByUnit(unitId: string): Lesson[] {
    return this.lessons.filter((l) => l.unitId === unitId).sort((a, b) => a.order - b.order);
  }

  public getExercisesByLesson(lessonId: string): Exercise[] {
    return this.exercises.filter((e) => e.lessonId === lessonId).sort((a, b) => a.order - b.order);
  }

  public getExercisesByUnit(unitId: string): Exercise[] {
    return this.exercises.filter((e) => e.unitId === unitId).sort((a, b) => a.order - b.order);
  }

  public getExerciseById(id: string): Exercise | undefined {
    return this.exercises.find((e) => e.id === id);
  }

  public getVocabularyByUnit(unitId: string): VocabularyItem[] {
    return this.vocabulary.filter((v) => v.unitId === unitId);
  }

  public getVideoByUnit(unitId: string): UnitVideo | undefined {
    return this.videos.find((v) => v.unitId === unitId);
  }

  public getChecklistByUnit(unitId: string): UnitChecklistItem[] {
    return this.checklist.filter((c) => c.unitId === unitId).map((item) => ({
      ...item,
      isCompleted: this.progress.completedChecklistIds.includes(item.id),
    }));
  }

  public getProgress(): UserProgressState {
    return this.progress;
  }

  // Actions
  public completeExercise(exerciseId: string, skillCategory?: SkillType) {
    if (!this.progress.completedExerciseIds.includes(exerciseId)) {
      this.progress.completedExerciseIds.push(exerciseId);

      // Auto update corresponding checklist item if exists
      const checklistMatch = this.checklist.find((c) => c.exerciseId === exerciseId);
      if (checklistMatch && !this.progress.completedChecklistIds.includes(checklistMatch.id)) {
        this.progress.completedChecklistIds.push(checklistMatch.id);
      }

      this.recalculateSkillProgress();
      this.saveToLocalStorage();
    }
  }

  public completeVideo(videoId: string) {
    if (!this.progress.completedVideoIds.includes(videoId)) {
      this.progress.completedVideoIds.push(videoId);

      const videoChecklist = this.checklist.find((c) => c.category === 'Video');
      if (videoChecklist && !this.progress.completedChecklistIds.includes(videoChecklist.id)) {
        this.progress.completedChecklistIds.push(videoChecklist.id);
      }

      this.recalculateSkillProgress();
      this.saveToLocalStorage();
    }
  }

  public toggleChecklistItem(item: UnitChecklistItem) {
    const index = this.progress.completedChecklistIds.indexOf(item.id);
    if (index > -1) {
      this.progress.completedChecklistIds.splice(index, 1);
    } else {
      this.progress.completedChecklistIds.push(item.id);
    }
    this.recalculateSkillProgress();
    this.saveToLocalStorage();
  }

  public recordTestScore(unitId: string, score: number, total: number) {
    this.progress.testScores[unitId] = {
      score,
      total,
      date: new Date().toISOString(),
    };
    
    const testChecklist = this.checklist.find((c) => c.category === 'Test' && c.unitId === unitId);
    if (testChecklist && !this.progress.completedChecklistIds.includes(testChecklist.id)) {
      this.progress.completedChecklistIds.push(testChecklist.id);
    }

    this.recalculateSkillProgress();
    this.saveToLocalStorage();
  }

  public setCurrentNavigation(levelId: string, unitId: string, lessonId: string) {
    this.progress.currentLevelId = levelId;
    this.progress.currentUnitId = unitId;
    this.progress.currentLessonId = lessonId;
    this.saveToLocalStorage();
  }

  private recalculateSkillProgress() {
    const totalEx = this.exercises.length || 1;
    const completedEx = this.progress.completedExerciseIds.length;
    const pct = Math.round((completedEx / totalEx) * 100);

    this.progress.skillProgress = {
      Vocabulary: Math.min(100, Math.round(pct * 1.1)),
      Grammar: Math.min(100, pct),
      Reading: Math.min(100, Math.round(pct * 0.9)),
      Listening: Math.min(100, Math.round(pct * 0.95)),
      Speaking: Math.min(100, this.progress.completedExerciseIds.some(id => this.getExerciseById(id)?.type === 'SPEAKING') ? 100 : 0),
      Writing: Math.min(100, this.progress.completedExerciseIds.some(id => this.getExerciseById(id)?.type === 'WRITING') ? 100 : 0),
      Video: this.progress.completedVideoIds.length > 0 ? 100 : 0,
      Review: Math.min(100, pct),
      Test: this.progress.testScores['unit-b1-1'] ? Math.round((this.progress.testScores['unit-b1-1'].score / this.progress.testScores['unit-b1-1'].total) * 100) : 0,
    };
  }

  public getOverallUnitProgress(unitId: string): number {
    const unitChecklist = this.getChecklistByUnit(unitId);
    if (!unitChecklist.length) return 0;
    const completedCount = unitChecklist.filter((c) => c.isCompleted).length;
    return Math.round((completedCount / unitChecklist.length) * 100);
  }

  // Admin mutation methods
  public addExercise(exercise: Exercise) {
    this.exercises.push(exercise);
  }

  public addVocabulary(item: VocabularyItem) {
    this.vocabulary.push(item);
  }
}

export const getAppStore = () => AppStore.getInstance();
