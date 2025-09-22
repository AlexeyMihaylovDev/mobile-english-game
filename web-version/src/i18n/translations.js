// Система интернационализации и поддержка языков
export const LANGUAGES = {
  HE: 'he',
  EN: 'en',
  RU: 'ru'
};

export const translations = {
  [LANGUAGES.HE]: {
    // Основные элементы интерфейса
    appTitle: '🎮 לומדים אנגלית! 🎮',
    subtitle: 'משחק כיף לילדים',
    description: 'למדו מילים חדשות עם כל שלב!',
    
    // Кнопки и действия
    startGame: 'התחל משחק',
    resetGame: 'התחל מחדש',
    showTranslation: 'הצג תרגום',
    hideTranslation: 'הסתר תרגום',
    hint: '💡 רמז',
    know: 'יודע! ✅',
    dontKnow: 'לא יודע ❌',
    
    // Режимы игры
    learningMode: '📚 למידה',
    testingMode: '🎯 בחינה',
    sentenceMode: '📝 משפטים',
    
    // Статистика
    score: 'נקודות',
    streak: 'רצף',
    level: 'שלב',
    words: 'מילים',
    
    // Сообщения
    tryAgain: 'נסה שוב!',
    congratulations: 'כל הכבוד! 🎉',
    levelCompleted: 'השלמת את השלב',
    gameCompleted: 'המשחק הושלם! 🏆',
    champion: 'אתה אלוף אמיתי!',
    
    // Подсказки и мотивация
    hintText: 'המילה מתחילה באות',
    andMeans: 'ופירושה',
    excellent: 'מעולה! המשך כך! 🔥',
    incredible: 'מדהים! אתה בדרך הנכונה! ⭐',
    amazing: 'נפלא! אתה אלוף אמיתי! 🏆',
    fantastic: 'פנטסטי! הזיכרון שלך עובד מצוין! 🧠',
    
    // Настройки
    sound: 'קול',
    vibration: 'רטט',
    settings: 'הגדרות',
    
    // Уровни и темы
    animals: 'חיות',
    colors: 'צבעים',
    food: 'אוכל',
    family: 'משפחה',
    house: 'בית',
    school: 'בית ספר',
    
    // Элементы дома
    door: 'דלת',
    window: 'חלון',
    bed: 'מיטה',
    kitchen: 'מטבח',
    bathroom: 'שירותים',
    room: 'חדר',
    table: 'שולחן',
    chair: 'כיסא',
    
    // Элементы школы
    book: 'ספר',
    pen: 'עט',
    teacher: 'מורה',
    student: 'תלמיד',
    classroom: 'כיתה',
    homework: 'שיעורי בית',
    lesson: 'שיעור',
    test: 'מבחן',
    
    // Предложения
    sentences: {
      house: [
        'הבית גדול',
        'הדלת פתוחה',
        'החלון נקי',
        'המיטה נוחה',
        'המטבח יפה'
      ],
      school: [
        'הספר על השולחן',
        'המורה טובה',
        'התלמיד לומד',
        'הכיתה גדולה',
        'השיעור מעניין'
      ]
    }
  },
  
  [LANGUAGES.EN]: {
    // Основные элементы интерфейса
    appTitle: '🎮 Learning English! 🎮',
    subtitle: 'Fun game for kids',
    description: 'Learn new words with each level!',
    
    // Кнопки и действия
    startGame: 'Start Game',
    resetGame: 'Reset Game',
    showTranslation: 'Show Translation',
    hideTranslation: 'Hide Translation',
    hint: '💡 Hint',
    know: 'I Know! ✅',
    dontKnow: 'I Don\'t Know ❌',
    
    // Режимы игры
    learningMode: '📚 Learning',
    testingMode: '🎯 Testing',
    sentenceMode: '📝 Sentences',
    
    // Статистика
    score: 'Score',
    streak: 'Streak',
    level: 'Level',
    words: 'Words',
    
    // Сообщения
    tryAgain: 'Try again!',
    congratulations: 'Congratulations! 🎉',
    levelCompleted: 'Level completed',
    gameCompleted: 'Game completed! 🏆',
    champion: 'You are a real champion!',
    
    // Подсказки и мотивация
    hintText: 'This word starts with letter',
    andMeans: 'and means',
    excellent: 'Excellent! Keep it up! 🔥',
    incredible: 'Incredible! You\'re on the right track! ⭐',
    amazing: 'Amazing! You\'re a real champion! 🏆',
    fantastic: 'Fantastic! Your memory works great! 🧠',
    
    // Настройки
    sound: 'Sound',
    vibration: 'Vibration',
    settings: 'Settings',
    
    // Уровни и темы
    animals: 'Animals',
    colors: 'Colors',
    food: 'Food',
    family: 'Family',
    house: 'House',
    school: 'School',
    
    // Элементы дома
    door: 'door',
    window: 'window',
    bed: 'bed',
    kitchen: 'kitchen',
    bathroom: 'bathroom',
    room: 'room',
    table: 'table',
    chair: 'chair',
    
    // Элементы школы
    book: 'book',
    pen: 'pen',
    teacher: 'teacher',
    student: 'student',
    classroom: 'classroom',
    homework: 'homework',
    lesson: 'lesson',
    test: 'test',
    
    // Предложения
    sentences: {
      house: [
        'The house is big',
        'The door is open',
        'The window is clean',
        'The bed is comfortable',
        'The kitchen is beautiful'
      ],
      school: [
        'The book is on the table',
        'The teacher is good',
        'The student is learning',
        'The classroom is big',
        'The lesson is interesting'
      ]
    }
  }
};

// Функция для получения текста на нужном языке
export const getText = (key, language = LANGUAGES.HE, params = {}) => {
  const keys = key.split('.');
  let text = translations[language];
  
  for (const k of keys) {
    if (text && typeof text === 'object') {
      text = text[k];
    } else {
      break;
    }
  }
  
  if (typeof text === 'string') {
    // Замена параметров в тексте
    return text.replace(/\{(\w+)\}/g, (match, param) => params[param] || match);
  }
  
  // Fallback на английский если перевод не найден
  if (language !== LANGUAGES.EN) {
    return getText(key, LANGUAGES.EN, params);
  }
  
  return key;
};

// Определение направления текста (RTL для иврита)
export const getTextDirection = (language) => {
  return language === LANGUAGES.HE ? 'rtl' : 'ltr';
};

// Определение выравнивания текста
export const getTextAlign = (language) => {
  return language === LANGUAGES.HE ? 'right' : 'left';
};
