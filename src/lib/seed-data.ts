import { Level, Unit, Lesson, Exercise, VocabularyItem, UnitVideo, UnitChecklistItem } from '@/types/database';

export const INITIAL_LEVELS: Level[] = [
  {
    id: 'level-a1',
    code: 'A1',
    title: 'Elementary',
    description: 'Basic communication, everyday greetings, simple grammar and foundational vocabulary.',
    order: 1,
    icon: '🌱',
    unitCount: 10,
  },
  {
    id: 'level-a2',
    code: 'A2',
    title: 'Pre-Intermediate',
    description: 'Routine tasks, daily conversations, describing experiences and hobbies.',
    order: 2,
    icon: '🌿',
    unitCount: 10,
  },
  {
    id: 'level-b1',
    code: 'B1',
    title: 'Intermediate',
    description: 'Main points of clear standard input on familiar matters, travel, work, and opinion expression.',
    order: 3,
    icon: '🌲',
    unitCount: 10,
  },
  {
    id: 'level-b1plus',
    code: 'B1+',
    title: 'Intermediate Plus',
    description: 'Expanded fluency, complex sentence structures, nuanced discussions and media listening.',
    order: 4,
    icon: '🚀',
    unitCount: 10,
  },
  {
    id: 'level-b2',
    code: 'B2',
    title: 'Upper-Intermediate',
    description: 'Complex technical text, fluent spontaneous interaction with native speakers.',
    order: 5,
    icon: '⚡',
    unitCount: 10,
  },
  {
    id: 'level-c1',
    code: 'C1',
    title: 'Advanced',
    description: 'Flexible, effective language use for social, academic and professional purposes.',
    order: 6,
    icon: '👑',
    unitCount: 10,
  },
];

export const INITIAL_UNITS: Unit[] = [
  {
    id: 'unit-b1-1',
    levelId: 'level-b1',
    unitNumber: 1,
    title: 'Trends & Modern Life',
    description: 'Explore changing habits, social media trends, present simple vs continuous, and key life vocabulary.',
    summary: 'In this unit, you will learn to describe changing lifestyle trends, practice present tenses, listen to an interview about digital detox, and discuss your habits using ChatGPT.',
    order: 1,
  },
  {
    id: 'unit-b1-2',
    levelId: 'level-b1',
    unitNumber: 2,
    title: 'Travel & Global Cultures',
    description: 'Discuss past experiences, holiday stories, travel etiquette, and narrative tenses.',
    summary: 'Focus on past simple vs past continuous, travel vocabulary, listening to travel podcasts, and describing memorable journeys.',
    order: 2,
  },
  {
    id: 'unit-b1-3',
    levelId: 'level-b1',
    unitNumber: 3,
    title: 'Work, Careers & Success',
    description: 'Job applications, workplace communication, future plans with be going to vs will.',
    summary: 'Develop professional vocabulary, master interview strategies, listen to career advisors, and practice mock job interviews.',
    order: 3,
  },
];

export const INITIAL_LESSONS: Lesson[] = [
  {
    id: 'lesson-b1-1-1',
    unitId: 'unit-b1-1',
    lessonNumber: 1,
    title: '1.1 Changing Trends & Daily Habits',
    type: 'VOCAB',
    order: 1,
  },
  {
    id: 'lesson-b1-1-2',
    unitId: 'unit-b1-1',
    lessonNumber: 2,
    title: '1.2 Digital Detox & Listening Skills',
    type: 'SKILLS',
    order: 2,
  },
  {
    id: 'lesson-b1-1-3',
    unitId: 'unit-b1-1',
    lessonNumber: 3,
    title: '1.3 Speaking & ChatGPT Practice',
    type: 'SKILLS',
    order: 3,
  },
];

export const INITIAL_EXERCISES: Exercise[] = [
  // 1. MULTIPLE CHOICE
  {
    id: 'ex-b1-1-1',
    unitId: 'unit-b1-1',
    lessonId: 'lesson-b1-1-1',
    exerciseNumber: '1A',
    instruction: 'Choose the correct tense (Present Simple or Present Continuous) to complete each sentence.',
    type: 'MULTIPLE_CHOICE',
    content: {
      question: 'More and more young adults _______ less time watching traditional television these days.',
      options: ['are spending', 'spend', 'spent', 'were spending'],
    },
    answer: 'are spending',
    explanation: 'We use the Present Continuous for trends and changing situations happening around now.',
    order: 1,
  },

  // 2. FILL IN THE BLANKS
  {
    id: 'ex-b1-1-2',
    unitId: 'unit-b1-1',
    lessonId: 'lesson-b1-1-1',
    exerciseNumber: '1B',
    instruction: 'Fill in the blanks with the correct form of the words in brackets.',
    type: 'FILL_BLANKS',
    content: {
      sentenceParts: ['Technology is fast ', ' (transform) how people communicate in urban areas.'],
    },
    answer: 'transforming',
    explanation: 'The sentence describes a current ongoing trend, requiring Present Continuous (transforming).',
    order: 2,
  },

  // 3. TRUE / FALSE
  {
    id: 'ex-b1-1-3',
    unitId: 'unit-b1-1',
    lessonId: 'lesson-b1-1-1',
    exerciseNumber: '1C',
    instruction: 'Read the statement about modern lifestyle trends and decide whether it is True or False.',
    type: 'TRUE_FALSE',
    content: {
      statement: 'According to recent surveys, remote working is decreasing worldwide.',
    },
    answer: false,
    explanation: 'Survey statistics show that remote working has significantly increased, not decreased.',
    order: 3,
  },

  // 4. MATCHING
  {
    id: 'ex-b1-1-4',
    unitId: 'unit-b1-1',
    lessonId: 'lesson-b1-1-1',
    exerciseNumber: '2A',
    instruction: 'Match the vocabulary words with their correct English definitions.',
    type: 'MATCHING',
    content: {
      pairs: [
        { left: 'Digital Detox', right: 'A period of time spent avoiding electronic devices' },
        { left: 'Sedentary', right: 'Involving little physical activity or movement' },
        { left: 'Work-life Balance', right: 'Equilibrium between professional duties and personal life' },
        { left: 'Minimalism', right: 'A lifestyle focused on owning fewer physical possessions' },
      ],
    },
    answer: {
      'Digital Detox': 'A period of time spent avoiding electronic devices',
      'Sedentary': 'Involving little physical activity or movement',
      'Work-life Balance': 'Equilibrium between professional duties and personal life',
      'Minimalism': 'A lifestyle focused on owning fewer physical possessions',
    },
    explanation: 'Matching correct collocations and definitions improves academic vocabulary.',
    order: 4,
  },

  // 5. DRAG & DROP
  {
    id: 'ex-b1-1-5',
    unitId: 'unit-b1-1',
    lessonId: 'lesson-b1-1-1',
    exerciseNumber: '2B',
    instruction: 'Drag the appropriate prepositions into the correct gaps.',
    type: 'DRAG_DROP',
    content: {
      tokens: ['on', 'with', 'in', 'for'],
      template: 'Many people are focusing _____ improving their mental health and spending more time _____ nature.',
    },
    answer: ['on', 'in'],
    explanation: 'The phrase is "focusing ON" and "spending time IN nature".',
    order: 5,
  },

  // 6. SENTENCE ORDERING
  {
    id: 'ex-b1-1-6',
    unitId: 'unit-b1-1',
    lessonId: 'lesson-b1-1-1',
    exerciseNumber: '2C',
    instruction: 'Put the scrambled words into the correct grammatical order to form a coherent sentence.',
    type: 'SENTENCE_ORDERING',
    content: {
      words: ['spending', 'People', 'are', 'time', 'more', 'outdoors', 'nowadays.'],
    },
    answer: 'People are spending more time outdoors nowadays.',
    explanation: 'Subject (People) + Auxiliary (are) + Verb-ing (spending) + Object (more time) + Adverbial (outdoors nowadays).',
    order: 6,
  },

  // 7. LISTENING EXERCISE
  {
    id: 'ex-b1-1-7',
    unitId: 'unit-b1-1',
    lessonId: 'lesson-b1-1-2',
    exerciseNumber: '3A',
    instruction: 'Listen to the interview audio track about Digital Detox and answer the comprehension question below.',
    type: 'LISTENING',
    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3',
    transcript: "Presenter: Welcome back to Life Trends. Today we're talking to Dr. Sarah Jenkins about digital detoxing.\nSarah: Thanks for having me! A digital detox isn't about throwing your smartphone away forever. It's simply about setting healthy boundaries. For instance, shutting off notification alerts after 8 PM gives your brain time to rest before sleep.",
    content: {
      question: 'What is Dr. Sarah Jenkins’ main suggestion for starting a digital detox?',
      options: [
        'Throwing your smartphone away permanently',
        'Shutting off notification alerts after 8 PM',
        'Deleting all social media accounts',
        'Buying a classical non-smart phone'
      ],
    },
    answer: 'Shutting off notification alerts after 8 PM',
    explanation: 'Dr. Sarah explicitly states that setting healthy boundaries like turning off notifications after 8 PM gives your brain rest.',
    order: 7,
  },

  // 8. DICTATION
  {
    id: 'ex-b1-1-8',
    unitId: 'unit-b1-1',
    lessonId: 'lesson-b1-1-2',
    exerciseNumber: '3B',
    instruction: 'Listen carefully to the audio snippet and type the exact sentence you hear.',
    type: 'DICTATION',
    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3',
    transcript: 'Setting healthy boundaries helps your brain rest before sleep.',
    content: {
      targetText: 'Setting healthy boundaries helps your brain rest before sleep.',
    },
    answer: 'Setting healthy boundaries helps your brain rest before sleep.',
    explanation: 'Pay attention to spelling, capital letters, and punctuation.',
    order: 8,
  },

  // 9. READING EXERCISE
  {
    id: 'ex-b1-1-9',
    unitId: 'unit-b1-1',
    lessonId: 'lesson-b1-1-2',
    exerciseNumber: '3C',
    instruction: 'Read the short article carefully and answer the question that follows.',
    type: 'READING',
    content: {
      passage: "The Rise of Micro-Habits\nSmall, daily habits are taking the wellness world by storm. Rather than promising to exercise for two hours every day, modern productivity experts recommend 'micro-habits'—such as doing five pushups after brushing your teeth or reading two pages before bed. Research shows that tiny actions eliminate friction and lead to long-lasting behavioral change.",
      question: 'Why do experts recommend micro-habits over dramatic lifestyle overhauls?',
      options: [
        'They eliminate friction and foster long-lasting behavioral change.',
        'They require expensive gym equipment.',
        'They take two hours to complete every morning.',
        'They are difficult to remember.'
      ],
    },
    answer: 'They eliminate friction and foster long-lasting behavioral change.',
    explanation: 'The text highlights that tiny daily actions reduce friction and establish permanent habits.',
    order: 9,
  },

  // 10. SPEAKING EXERCISE (Navigate Book visual + ChatGPT Prompt helper + recorder)
  {
    id: 'ex-b1-1-10',
    unitId: 'unit-b1-1',
    lessonId: 'lesson-b1-1-3',
    exerciseNumber: '4A',
    instruction: 'Look at the Navigate textbook picture, review the questions, and use ChatGPT (Voice or Chat mode) to practice speaking about lifestyle trends.',
    type: 'SPEAKING',
    content: {},
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop',
    speakingPrompt: {
      topic: 'Modern Lifestyle Trends & Screen Time',
      questions: [
        'What are the people in the picture doing?',
        'Do you think technology brings people closer together or pushes them apart?',
        'How many hours a day do you spend on your smartphone or computer?',
        'What changes would you like to make to your daily routine?'
      ],
      targetVocabulary: ['sedentary', 'digital detox', 'screen time', 'habits', 'balance', 'gadgets'],
      suggestedGrammar: 'Present Continuous for current trends ("I am trying to...", "People are spending...")',
      aiRole: 'AI Teacher',
      systemPromptTemplate: `You are an encouraging English teacher guiding a B1 Intermediate student through Navigate Unit 1 Speaking exercise. 
Topic: Modern Lifestyle Trends & Screen Time.
Ask me the following questions one by one. Listen to my answer, gently correct any major grammar or vocabulary mistakes, and ask a follow-up question using the target words: sedentary, digital detox, screen time, habits, balance.
Keep your responses friendly, concise, and focused on B1 English level!`
    },
    answer: null,
    explanation: 'Copy the prompt to ChatGPT, start Voice Mode, practice your answers, and self-record your final attempt!',
    order: 10,
  },

  // 11. WRITING EXERCISE
  {
    id: 'ex-b1-1-11',
    unitId: 'unit-b1-1',
    lessonId: 'lesson-b1-1-3',
    exerciseNumber: '4B',
    instruction: 'Write a short paragraph (80–120 words) describing your daily habits and how technology affects your routine.',
    type: 'WRITING',
    content: {
      minWords: 80,
      maxWords: 120,
      promptText: 'Describe how you use technology in your daily life. What are your good digital habits, and what would you like to improve?',
      checklist: [
        'Use Present Simple for routines and Present Continuous for current trends.',
        'Include at least 3 target words (e.g., balance, habits, screen time).',
        'Check spelling and paragraph structure.'
      ],
    },
    answer: null,
    explanation: 'Ensure clear organization with an introduction, body details, and conclusion.',
    order: 11,
  },
];

export const INITIAL_VOCABULARY: VocabularyItem[] = [
  {
    id: 'v1',
    unitId: 'unit-b1-1',
    lessonId: 'lesson-b1-1-1',
    word: 'Digital Detox',
    phonetic: '/ˈdɪdʒ.ɪ.təl ˈdiː.tɒks/',
    translation: 'Raqamli detoks (gadjetlardan tanaffus qilish)',
    partOfSpeech: 'noun',
    audioUrl: 'https://ssl.gstatic.com/dictionary/static/sounds/oxford/digital--_gb_1.mp3',
    exampleSentence: 'I decided to do a digital detox over the weekend and stayed away from my phone.',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'v2',
    unitId: 'unit-b1-1',
    lessonId: 'lesson-b1-1-1',
    word: 'Sedentary',
    phonetic: '/ˈsed.ən.tər.i/',
    translation: 'Kam harakat, o‘tirib ishlanadigan',
    partOfSpeech: 'adjective',
    audioUrl: 'https://ssl.gstatic.com/dictionary/static/sounds/oxford/sedentary--_gb_1.mp3',
    exampleSentence: 'A sedentary lifestyle can lead to health problems if you do not exercise.',
    imageUrl: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'v3',
    unitId: 'unit-b1-1',
    lessonId: 'lesson-b1-1-1',
    word: 'Work-life Balance',
    phonetic: '/ˌwɜːk.laɪf ˈbæl.əns/',
    translation: 'Ish va shaxsiy hayot o‘rtasidagi muvozanat',
    partOfSpeech: 'noun',
    audioUrl: 'https://ssl.gstatic.com/dictionary/static/sounds/oxford/balance--_gb_1.mp3',
    exampleSentence: 'Maintaining a healthy work-life balance is essential for long-term happiness.',
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'v4',
    unitId: 'unit-b1-1',
    lessonId: 'lesson-b1-1-1',
    word: 'Minimalism',
    phonetic: '/ˈmɪn.ɪ.mə.lɪ.zəm/',
    translation: 'Minimalizm (ortiqcha narsalardan voz kechish)',
    partOfSpeech: 'noun',
    audioUrl: 'https://ssl.gstatic.com/dictionary/static/sounds/oxford/minimalism--_gb_1.mp3',
    exampleSentence: 'Minimalism helps people focus on experiences rather than material possessions.',
    imageUrl: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'v5',
    unitId: 'unit-b1-1',
    lessonId: 'lesson-b1-1-1',
    word: 'Habitual',
    phonetic: '/həˈbɪtʃ.u.əl/',
    translation: 'Odatga aylangan, surunkali',
    partOfSpeech: 'adjective',
    audioUrl: '',
    exampleSentence: 'Checking emails first thing in the morning has become a habitual action for many.',
    imageUrl: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=600&auto=format&fit=crop',
  },
];

export const INITIAL_VIDEOS: UnitVideo[] = [
  {
    id: 'vid-b1-1',
    unitId: 'unit-b1-1',
    lessonId: 'lesson-b1-1-3',
    title: 'Unit 1 Video: Changing Habits in the 21st Century',
    description: 'Watch Oxford Navigate documentary on how urban communities are redesigning their daily schedules to prioritize wellness and human connection.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop',
    transcript: "Narrator: In the fast-paced modern world, technology shapes every second of our routine. But across major capitals, a new movement is emerging—reclaiming focus through simple daily rituals...",
    duration: '03:45',
    order: 1,
  },
];

export const INITIAL_CHECKLIST: UnitChecklistItem[] = [
  { id: 'chk-1', unitId: 'unit-b1-1', category: 'Vocabulary', title: 'Learn Unit 1 target vocabulary & flashcards', isRequired: true, isCompleted: false },
  { id: 'chk-2', unitId: 'unit-b1-1', category: 'Grammar', title: 'Master Present Simple vs Present Continuous', isRequired: true, isCompleted: false },
  { id: 'chk-3', unitId: 'unit-b1-1', category: 'Reading', title: 'Complete Reading passage on Micro-Habits', isRequired: true, isCompleted: false },
  { id: 'chk-4', unitId: 'unit-b1-1', category: 'Listening', title: 'Listen to Dr. Sarah Jenkins interview & Dictation', isRequired: true, isCompleted: false },
  { id: 'chk-5', unitId: 'unit-b1-1', category: 'Speaking', title: 'Practice Speaking task with ChatGPT Prompt Helper', isRequired: true, isCompleted: false },
  { id: 'chk-6', unitId: 'unit-b1-1', category: 'Writing', title: 'Complete Writing task on daily technology habits', isRequired: true, isCompleted: false },
  { id: 'chk-7', unitId: 'unit-b1-1', category: 'Video', title: 'Watch Unit 1 documentary video to completion', isRequired: true, isCompleted: false },
  { id: 'chk-8', unitId: 'unit-b1-1', category: 'Test', title: 'Pass Unit 1 Test with at least 75% score', isRequired: true, isCompleted: false },
];
