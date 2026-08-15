import { Level, Unit, Lesson, Exercise, VocabularyItem, UnitVideo, UnitChecklistItem } from '@/types/database';

export const INITIAL_LEVELS: Level[] = [
  {
    id: 'level-a1',
    code: 'A1',
    title: 'Elementary',
    description: 'Foundational English: greetings, basic grammar, everyday expressions.',
    order: 1,
    icon: '🌱',
    unitCount: 12,
  },
  {
    id: 'level-a2',
    code: 'A2',
    title: 'Pre-Intermediate (Active)',
    description: 'Navigate B1 Pre-Intermediate: daily routines, free time, past and future tenses, storytelling, and opinion expressions.',
    order: 2,
    icon: '📘',
    unitCount: 12,
  },
  {
    id: 'level-b1',
    code: 'B1',
    title: 'Intermediate',
    description: 'Workplace interactions, global cultures, lifestyle trends, and expanded fluency.',
    order: 3,
    icon: '🌲',
    unitCount: 12,
  },
  {
    id: 'level-b1plus',
    code: 'B1+',
    title: 'Intermediate Plus',
    description: 'Nuanced grammar, complex listening podcasts, and academic speaking.',
    order: 4,
    icon: '🚀',
    unitCount: 12,
  },
  {
    id: 'level-b2',
    code: 'B2',
    title: 'Upper-Intermediate',
    description: 'Spontaneous discussions with native speakers, professional presentations.',
    order: 5,
    icon: '⚡',
    unitCount: 12,
  },
  {
    id: 'level-c1',
    code: 'C1',
    title: 'Advanced',
    description: 'Academic discourse, complex idiomatic expressions, high-level writing.',
    order: 6,
    icon: '👑',
    unitCount: 12,
  },
];

export const INITIAL_UNITS: Unit[] = [
  {
    id: 'unit-preint-1',
    levelId: 'level-a2',
    unitNumber: 1,
    title: 'Unit 1: Time',
    description: 'Daily life psychology, free time & running with Haruki Murakami, nouns/verbs with same form, weather vocabulary, opinion expressions, and Chile adventure sports video.',
    summary: 'In this unit from Oxford Navigate Pre-Intermediate, you will analyze your relationship with time, master Question Forms with do/did, practice Present Simple and Adverbs of Frequency, learn nouns and verbs with the same form, give opinions politely, write a web post using and/but/so, and watch the Pucón Chile adventure sports documentary.',
    order: 1,
  },
  {
    id: 'unit-preint-2',
    levelId: 'level-a2',
    unitNumber: 2,
    title: 'Unit 2: Movement & Travel',
    description: 'Transport, travel adventures, past simple vs past continuous, and storytelling.',
    summary: 'Explore different forms of transport, narrate memorable holiday journeys, and listen to travel podcasts.',
    order: 2,
  },
  {
    id: 'unit-preint-3',
    levelId: 'level-a2',
    unitNumber: 3,
    title: 'Unit 3: Friends & Family',
    description: 'Relationships, describing personality, comparatives and superlatives.',
    summary: 'Describe friends, discuss family dynamics, and practice social conversations.',
    order: 3,
  },
];

export const INITIAL_LESSONS: Lesson[] = [
  {
    id: 'lesson-1-1',
    unitId: 'unit-preint-1',
    lessonNumber: 1,
    title: '1.1 Do you live in the past, present or future?',
    type: 'SKILLS',
    order: 1,
  },
  {
    id: 'lesson-1-2',
    unitId: 'unit-preint-1',
    lessonNumber: 2,
    title: '1.2 Free time & Murakami',
    type: 'GRAMMAR',
    order: 2,
  },
  {
    id: 'lesson-1-3',
    unitId: 'unit-preint-1',
    lessonNumber: 3,
    title: '1.3 Vocabulary focus — Trends & Photos',
    type: 'VOCAB',
    order: 3,
  },
  {
    id: 'lesson-1-4',
    unitId: 'unit-preint-1',
    lessonNumber: 4,
    title: '1.4 Speaking & Writing: Weather & Opinions',
    type: 'SKILLS',
    order: 4,
  },
  {
    id: 'lesson-1-5',
    unitId: 'unit-preint-1',
    lessonNumber: 5,
    title: '1.5 Video: Adventure sports in Chile',
    type: 'REVIEW',
    order: 5,
  },
];

export const INITIAL_EXERCISES: Exercise[] = [
  // ==================== LESSON 1.1 ====================
  // 1.1 Ex 1: Reading & Time Types
  {
    id: 'ex-1-1-1',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-1',
    exerciseNumber: '1A',
    instruction: 'Read the text about Professor Philip Zimbardo’s time theory and choose the statement that describes past-focused people.',
    type: 'READING',
    content: {
      passage: "The Secret Powers of Time\nDo you often think about the past? Can you enjoy the present time, or do you worry about the future?\nThe psychologist Professor Philip Zimbardo describes three types of people:\n1. Past-focused people remember good memories, value family traditions, and look at old photos.\n2. Present-focused people live for today, enjoy spontaneous activities, but may take risky decisions.\n3. Future-focused people set clear goals, plan ahead, and work hard for long-term success.",
      question: 'Which of the following is typical of past-focused people according to Professor Zimbardo?',
      options: [
        'They value family traditions and look at old photos.',
        'They take risky decisions without thinking.',
        'They never spend time with relatives.',
        'They only care about buying new gadgets.'
      ]
    },
    answer: 'They value family traditions and look at old photos.',
    explanation: 'The text states that past-focused people remember good memories and value family traditions.',
    order: 1,
  },

  // 1.1 Ex 2: Grammar Focus - Question Forms (Questions with do and did)
  {
    id: 'ex-1-1-2',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-1',
    exerciseNumber: '2A',
    instruction: 'Grammar Focus: Put the words in the correct order to form a question in the past simple.',
    type: 'SENTENCE_ORDERING',
    content: {
      words: ['did', 'When', 'you', 'last', 'see', 'your', 'older', 'relatives?'],
    },
    answer: 'When did you last see your older relatives?',
    explanation: 'Question word (When) + Auxiliary (did) + Subject (you) + Adverb (last) + Main verb (see) + Object (your older relatives)?',
    order: 2,
  },

  // 1.1 Ex 3: Fill in auxiliary verb
  {
    id: 'ex-1-1-3',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-1',
    exerciseNumber: '2B',
    instruction: 'Complete the question with the correct auxiliary verb (Do or Did).',
    type: 'FILL_BLANKS',
    content: {
      sentenceParts: ['How often ', ' you spend time with your close family?'],
    },
    answer: 'do',
    explanation: 'We use "do" with the present simple ("How often do you spend...").',
    order: 3,
  },

  // 1.1 Ex 4: Speaking Practice (ChatGPT Speaking Partner)
  {
    id: 'ex-1-1-4',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-1',
    exerciseNumber: '3A',
    instruction: 'Look at the questions and use ChatGPT to discuss your relationship with time (past, present, or future).',
    type: 'SPEAKING',
    content: {},
    imageUrl: 'https://images.unsplash.com/photo-1501139083538-0139583c060f?q=80&w=1200&auto=format&fit=crop',
    speakingPrompt: {
      topic: 'Navigate 1.1: The Secret Powers of Time',
      questions: [
        'Which sentence best describes your life: "My life is too busy", "I have time for everything", or "I have too much time"?',
        'Are you more past-focused, present-focused, or future-focused? Why?',
        'When did you last see your extended family or look through old photographs?'
      ],
      targetVocabulary: ['past-focused', 'present-focused', 'future-focused', 'memories', 'traditions', 'routine'],
      suggestedGrammar: 'Questions with do/did, Present Simple ("I usually plan...", "I remember...")',
      aiRole: 'AI Teacher',
      systemPromptTemplate: `You are an encouraging Oxford Navigate Pre-Intermediate English Teacher.
We are practicing Unit 1.1 "The Secret Powers of Time".
Ask me the 3 questions one by one:
1. Do you feel your life is too busy, or do you have time for everything?
2. Are you more past-focused (fond of traditions), present-focused (living in the moment), or future-focused (planning ahead)?
3. When did you last see your extended family?
Listen to my response, gently correct any grammar/vocabulary mistakes at A2/B1 level, and encourage me!`
    },
    answer: null,
    explanation: 'Copy the prompt to ChatGPT, open Voice Mode, and practice your conversation.',
    order: 4,
  },

  // ==================== LESSON 1.2 ====================
  // 1.2 Ex 1: Listening Track 1.1 (Haruki Murakami Book Review)
  {
    id: 'ex-1-2-1',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-2',
    exerciseNumber: '1A',
    instruction: 'Track 1.1: Listen to the review of Haruki Murakami’s book "What I Talk About When I Talk About Running" and answer the question.',
    type: 'LISTENING',
    audioUrl: '/audio/Track_1.1.mp3',
    transcript: "Presenter: Welcome to the Book Hour. Today we are looking at Haruki Murakami's memoir 'What I Talk About When I Talk About Running'. Murakami is a world-famous novelist, but did you know he runs a marathon every single year?\nReviewer: That's right. He started running in his thirties when he gave up running a jazz bar to become a full-time writer. For Murakami, running and writing require the same discipline.",
    content: {
      question: 'Why did Haruki Murakami start running in his thirties?',
      options: [
        'He gave up his jazz bar and needed discipline as a full-time writer.',
        'He wanted to win the Olympic marathon gold medal.',
        'His doctor told him never to sit down.',
        'He was bored of writing novels.'
      ]
    },
    answer: 'He gave up his jazz bar and needed discipline as a full-time writer.',
    explanation: 'The reviewer explains that Murakami took up running when he became a full-time writer to build physical discipline.',
    order: 5,
  },

  // 1.2 Ex 2: Track 1.2 (Adverbs of Frequency)
  {
    id: 'ex-1-2-2',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-2',
    exerciseNumber: '1B',
    instruction: 'Track 1.2: Listen and choose the correct adverb of frequency to complete the rule.',
    type: 'MULTIPLE_CHOICE',
    audioUrl: '/audio/Track_1.2.mp3',
    content: {
      question: 'Grammar Rule: An adverb of frequency (always, usually, never) usually goes _______ the main verb, but _______ the verb to be.',
      options: [
        'before / after',
        'after / before',
        'at the end / at the beginning',
        'between / inside'
      ]
    },
    answer: 'before / after',
    explanation: 'Example: "He nearly ALWAYS listens to rock music" (before main verb) and "He IS never worried" (after verb to be).',
    order: 6,
  },

  // 1.2 Ex 3: True / False on Murakami's routine
  {
    id: 'ex-1-2-3',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-2',
    exerciseNumber: '1C',
    instruction: 'Are the statements about Haruki Murakami True or False?',
    type: 'TRUE_FALSE',
    content: {
      statement: 'Murakami always worries about beating other runners in marathons.',
    },
    answer: false,
    explanation: 'False: Murakami states he is never worried about beating other people; his only goal is personal consistency.',
    order: 7,
  },

  // 1.2 Ex 4: Collocations with verbs (make, do, have, play, go)
  {
    id: 'ex-1-2-4',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-2',
    exerciseNumber: '2A',
    instruction: 'Match the verbs (make, do, have, play, go) with their correct free-time collocations.',
    type: 'MATCHING',
    content: {
      pairs: [
        { left: 'make', right: 'a to-do list / future plans' },
        { left: 'do', right: 'housework / exercise / yoga' },
        { left: 'have', right: 'a lie-in / a family meal' },
        { left: 'play', right: 'computer games / cards / basketball' },
        { left: 'go', right: 'running / on a trip / out for dinner' },
      ]
    },
    answer: {
      'make': 'a to-do list / future plans',
      'do': 'housework / exercise / yoga',
      'have': 'a lie-in / a family meal',
      'play': 'computer games / cards / basketball',
      'go': 'running / on a trip / out for dinner',
    },
    explanation: 'Collocations with common verbs are essential for natural English phrasing.',
    order: 8,
  },

  // ==================== LESSON 1.3 ====================
  // 1.3 Ex 1: Track 1.3 - Nouns and Verbs with the same form
  {
    id: 'ex-1-3-1',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-3',
    exerciseNumber: '1A',
    instruction: 'Track 1.3: Listen to the examples of words that can be both a noun and a verb with similar meanings.',
    type: 'LISTENING',
    audioUrl: '/audio/Track_1.3.mp3',
    transcript: "Speaker: Many words in English function as both nouns and verbs. For example:\n- look: Let's have a look (noun) / Look at the photo (verb).\n- post: She wrote a blog post (noun) / I post photos daily (verb).\n- record: They set a world record (noun) / He will record the audio (verb).",
    content: {
      question: 'Which sentence uses the word "post" as a VERB?',
      options: [
        'I post new updates on social media every morning.',
        'Did you read my latest blog post?',
        'The post office is open until 5 PM.',
        'He tied the horse to the wooden post.'
      ]
    },
    answer: 'I post new updates on social media every morning.',
    explanation: 'In "I post new updates...", "post" is the action (verb).',
    order: 9,
  },

  // 1.3 Ex 2: Trend vocabulary (increase, drop, decrease, rise)
  {
    id: 'ex-1-3-2',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-3',
    exerciseNumber: '2A',
    instruction: 'Complete the sentence with the correct trend vocabulary word.',
    type: 'FILL_BLANKS',
    content: {
      sentenceParts: ['The number of people taking photos on smartphones continues to ', ' (increase/grow) every year.'],
    },
    answer: 'increase',
    explanation: 'Both "increase" and "grow" describe upward trends.',
    order: 10,
  },

  // ==================== LESSON 1.4 ====================
  // 1.4 Ex 1: Weather Vocabulary
  {
    id: 'ex-1-4-1',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-4',
    exerciseNumber: '1A',
    instruction: 'Match the weather adjectives with their corresponding English definitions.',
    type: 'MATCHING',
    content: {
      pairs: [
        { left: 'chilly', right: 'unpleasantly cold' },
        { left: 'humid', right: 'warm and damp with water in the air' },
        { left: 'mild', right: 'not very cold or hot, pleasant' },
        { left: 'showers', right: 'short periods of rain' },
        { left: 'boiling', right: 'extremely hot' },
      ]
    },
    answer: {
      'chilly': 'unpleasantly cold',
      'humid': 'warm and damp with water in the air',
      'mild': 'not very cold or hot, pleasant',
      'showers': 'short periods of rain',
      'boiling': 'extremely hot',
    },
    explanation: 'Navigate 1.4 weather vocabulary adjectives.',
    order: 11,
  },

  // 1.4 Ex 2: Track 1.4 - Functional Language: Giving Opinions
  {
    id: 'ex-1-4-2',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-4',
    exerciseNumber: '2A',
    instruction: 'Track 1.4: Listen to three people discussing technology and opinions.',
    type: 'LISTENING',
    audioUrl: '/audio/Track_1.4.mp3',
    transcript: "Speaker 1: In my opinion, smartphones make life much easier.\nSpeaker 2: I agree with you, but people spend too much time staring at screens.\nSpeaker 3: I see your point, although tablets are wonderful for studying.",
    content: {
      question: 'Which phrase is used by Speaker 1 to express a personal opinion?',
      options: [
        'In my opinion...',
        'I strongly disagree...',
        'I do not know...',
        'Never mind...'
      ]
    },
    answer: 'In my opinion...',
    explanation: 'Navigate 1.4 teaches "In my opinion...", "I think...", "I agree with you", and "I see your point".',
    order: 12,
  },

  // 1.4 Ex 3: Track 1.5 - Functional Language: Polite Disagreement
  {
    id: 'ex-1-4-3',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-4',
    exerciseNumber: '2B',
    instruction: 'Track 1.5: Listen and complete the functional phrase used to politely disagree or qualify a point.',
    type: 'FILL_BLANKS',
    audioUrl: '/audio/Track_1.5.mp3',
    content: {
      sentenceParts: ['I see your ', ', but I still think personal meetings are better.'],
    },
    answer: 'point',
    explanation: 'The common polite disagreement phrase is "I see your point, but...".',
    order: 13,
  },

  // 1.4 Ex 4: Writing a web post with linkers (and, but, so)
  {
    id: 'ex-1-4-4',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-4',
    exerciseNumber: '3A',
    instruction: 'Navigate 1.4 Writing: Write a short web post (80–120 words) about your favorite season, weather, and free-time activities. Use linkers "and", "but", and "so".',
    type: 'WRITING',
    content: {
      minWords: 80,
      maxWords: 120,
      promptText: 'Describe your favorite season and the weather you enjoy most. What free-time activities do you do, and why?',
      checklist: [
        'Use at least two weather words (e.g. chilly, mild, sunny, showers).',
        'Use linkers "and", "but", and "so" to connect ideas.',
        'Mention at least two free-time activities with verbs (make, do, have, play, go).'
      ]
    },
    answer: null,
    explanation: 'Use clear sentence connection with "and", "but", and "so".',
    order: 14,
  },

  // ==================== LESSON 1.5 ====================
  // 1.5 Video: Adventure Sports in Chile
  {
    id: 'ex-1-5-1',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-5',
    exerciseNumber: '1A',
    instruction: 'Navigate 1.5 Video: Match the adventure sport terms with their definitions before watching the video on Pucón, Chile.',
    type: 'MATCHING',
    content: {
      pairs: [
        { left: 'hike', right: 'walk for a long distance in the countryside or mountains' },
        { left: 'climb', right: 'go or come up a hill, mountain, or rock face' },
        { left: 'slopes', right: 'parts of a hill or mountain, especially for skiing' },
        { left: 'rapids', right: 'fast-flowing and rough parts of a river' },
        { left: 'peak', right: 'the pointed top of a mountain' },
      ]
    },
    answer: {
      'hike': 'walk for a long distance in the countryside or mountains',
      'climb': 'go or come up a hill, mountain, or rock face',
      'slopes': 'parts of a hill or mountain, especially for skiing',
      'rapids': 'fast-flowing and rough parts of a river',
      'peak': 'the pointed top of a mountain',
    },
    explanation: 'Navigate 1.5 video vocabulary for Pucón, Chile adventure documentary.',
    order: 15,
  }
];

export const INITIAL_VOCABULARY: VocabularyItem[] = [
  {
    id: 'v-1',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-1',
    word: 'Past-focused',
    phonetic: '/pɑːst ˈfəʊ.kəst/',
    translation: 'O‘tmishga yo‘naltirilgan (xotiralarni qadrlovchi)',
    partOfSpeech: 'adjective',
    audioUrl: '',
    exampleSentence: 'Past-focused people love remembering old memories and family traditions.',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'v-2',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-1',
    word: 'Present-focused',
    phonetic: '/ˈprez.ənt ˈfəʊ.kəst/',
    translation: 'Hozirgi payt bilan yashovchi (bugun bilan qoniqadigan)',
    partOfSpeech: 'adjective',
    audioUrl: '',
    exampleSentence: 'Present-focused individuals focus on enjoying the current moment.',
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'v-3',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-1',
    word: 'Future-focused',
    phonetic: '/ˈfjuː.tʃər ˈfəʊ.kəst/',
    translation: 'Kelajakka intiluvchi (rejalar tuzib mehnat qiluvchi)',
    partOfSpeech: 'adjective',
    audioUrl: '',
    exampleSentence: 'Future-focused students plan ahead for their career goals.',
    imageUrl: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'v-4',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-2',
    word: 'Have a lie-in',
    phonetic: '/hæv ə ˈlaɪ.ɪn/',
    translation: 'Ertalab yotoqda ko‘proq uxlab dam olish',
    partOfSpeech: 'phrase',
    audioUrl: '',
    exampleSentence: 'On Sunday mornings, I love having a lie-in until 10 AM.',
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'v-5',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-2',
    word: 'Discipline',
    phonetic: '/ˈdɪs.ə.plɪn/',
    translation: 'Tartib-intizom, qat’iyat',
    partOfSpeech: 'noun',
    audioUrl: '',
    exampleSentence: 'Running marathons requires immense mental discipline.',
    imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'v-6',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-3',
    word: 'Decline',
    phonetic: '/dɪˈklaɪn/',
    translation: 'Kamayish, pasayish (trend)',
    partOfSpeech: 'verb / noun',
    audioUrl: '',
    exampleSentence: 'There was a steady decline in desktop computer sales.',
    imageUrl: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'v-7',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-4',
    word: 'Chilly',
    phonetic: '/ˈtʃɪl.i/',
    translation: 'Salqin, sovuqroq ob-havo',
    partOfSpeech: 'adjective',
    audioUrl: '',
    exampleSentence: 'It is a chilly autumn morning, so wear a warm coat.',
    imageUrl: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'v-8',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-4',
    word: 'Humid',
    phonetic: '/ˈhjuː.mɪd/',
    translation: 'Nam, dim ob-havo',
    partOfSpeech: 'adjective',
    audioUrl: '',
    exampleSentence: 'Summer in the tropics is often hot and humid.',
    imageUrl: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'v-9',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-5',
    word: 'Rapids',
    phonetic: '/ˈræp.ɪdz/',
    translation: 'Daryoning tez oquvchi toshloq qismi (oqim)',
    partOfSpeech: 'noun (plural)',
    audioUrl: '',
    exampleSentence: 'They enjoyed kayaking down the river rapids in Chile.',
    imageUrl: 'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?q=80&w=600&auto=format&fit=crop',
  },
];

export const INITIAL_VIDEOS: UnitVideo[] = [
  {
    id: 'vid-preint-1',
    unitId: 'unit-preint-1',
    lessonId: 'lesson-1-5',
    title: 'Unit 1 Video: Adventure Sports in Pucón, Chile',
    description: 'Oxford Navigate documentary on Pucón, Chile’s adventure capital: hiking up volcanoes, skiing, waterskiing, and kayaking down rapids.',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?q=80&w=800&auto=format&fit=crop',
    transcript: "Narrator: Welcome to Pucón, known as Chile's adventure capital! Surrounded by clear lakes, dense forests, and the famous Villarrica volcano, thrill-seekers from across the globe gather here. From kayaking down raging river rapids to skiing down active volcanic slopes, adventure is part of daily life...",
    duration: '03:30',
    order: 1,
  },
];

export const INITIAL_CHECKLIST: UnitChecklistItem[] = [
  { id: 'chk-1', unitId: 'unit-preint-1', category: 'Reading', title: '1.1 Read "The Secret Powers of Time" & answer questions', isRequired: true, isCompleted: false },
  { id: 'chk-2', unitId: 'unit-preint-1', category: 'Grammar', title: '1.1 Master Question forms with do/did', isRequired: true, isCompleted: false },
  { id: 'chk-3', unitId: 'unit-preint-1', category: 'Listening', title: '1.2 Listen to Haruki Murakami review (Track 1.1)', isRequired: true, isCompleted: false },
  { id: 'chk-4', unitId: 'unit-preint-1', category: 'Grammar', title: '1.2 Master Adverbs of Frequency (Track 1.2)', isRequired: true, isCompleted: false },
  { id: 'chk-5', unitId: 'unit-preint-1', category: 'Vocabulary', title: '1.3 Study Nouns & Verbs with same form (Track 1.3)', isRequired: true, isCompleted: false },
  { id: 'chk-6', unitId: 'unit-preint-1', category: 'Speaking', title: '1.4 Practice Asking for & Giving opinions (Track 1.4 & 1.5)', isRequired: true, isCompleted: false },
  { id: 'chk-7', unitId: 'unit-preint-1', category: 'Writing', title: '1.4 Write Web Post on weather & free time with and/but/so', isRequired: true, isCompleted: false },
  { id: 'chk-8', unitId: 'unit-preint-1', category: 'Video', title: '1.5 Watch "Adventure sports in Chile" video documentary', isRequired: true, isCompleted: false },
  { id: 'chk-9', unitId: 'unit-preint-1', category: 'Test', title: 'Pass Unit 1 Diagnostic Test with at least 75% score', isRequired: true, isCompleted: false },
];
