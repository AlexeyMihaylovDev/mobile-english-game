// Обновленная база данных слов с поддержкой иврита
export const gameData = {
  // Уровень 1: Дом
  house: {
    id: 'house',
    name: {
      he: 'בית',
      en: 'House'
    },
    type: 'words',
    difficulty: 1,
    words: [
      {
        id: 'house_1',
        english: 'house',
        hebrew: 'בית',
        image: '🏠',
        difficulty: 1,
        category: 'house'
      },
      {
        id: 'house_2',
        english: 'door',
        hebrew: 'דלת',
        image: '🚪',
        difficulty: 1,
        category: 'house'
      },
      {
        id: 'house_3',
        english: 'window',
        hebrew: 'חלון',
        image: '🪟',
        difficulty: 1,
        category: 'house'
      },
      {
        id: 'house_4',
        english: 'bed',
        hebrew: 'מיטה',
        image: '🛏️',
        difficulty: 1,
        category: 'house'
      },
      {
        id: 'house_5',
        english: 'kitchen',
        hebrew: 'מטבח',
        image: '🍳',
        difficulty: 2,
        category: 'house'
      },
      {
        id: 'house_6',
        english: 'bathroom',
        hebrew: 'שירותים',
        image: '🛁',
        difficulty: 2,
        category: 'house'
      },
      {
        id: 'house_7',
        english: 'room',
        hebrew: 'חדר',
        image: '🏠',
        difficulty: 2,
        category: 'house'
      },
      {
        id: 'house_8',
        english: 'table',
        hebrew: 'שולחן',
        image: '🪑',
        difficulty: 2,
        category: 'house'
      }
    ]
  },
  
  // Уровень 2: Школа
  school: {
    id: 'school',
    name: {
      he: 'בית ספר',
      en: 'School'
    },
    type: 'words',
    difficulty: 1,
    words: [
      {
        id: 'school_1',
        english: 'school',
        hebrew: 'בית ספר',
        image: '🏫',
        difficulty: 1,
        category: 'school'
      },
      {
        id: 'school_2',
        english: 'book',
        hebrew: 'ספר',
        image: '📚',
        difficulty: 1,
        category: 'school'
      },
      {
        id: 'school_3',
        english: 'pen',
        hebrew: 'עט',
        image: '✏️',
        difficulty: 1,
        category: 'school'
      },
      {
        id: 'school_4',
        english: 'teacher',
        hebrew: 'מורה',
        image: '👩‍🏫',
        difficulty: 1,
        category: 'school'
      },
      {
        id: 'school_5',
        english: 'student',
        hebrew: 'תלמיד',
        image: '👨‍🎓',
        difficulty: 2,
        category: 'school'
      },
      {
        id: 'school_6',
        english: 'classroom',
        hebrew: 'כיתה',
        image: '🏫',
        difficulty: 2,
        category: 'school'
      },
      {
        id: 'school_7',
        english: 'homework',
        hebrew: 'שיעורי בית',
        image: '📝',
        difficulty: 3,
        category: 'school'
      },
      {
        id: 'school_8',
        english: 'lesson',
        hebrew: 'שיעור',
        image: '📖',
        difficulty: 2,
        category: 'school'
      }
    ]
  },
  
  // Уровень 3: Предложения о доме
  houseSentences: {
    id: 'houseSentences',
    name: {
      he: 'משפטים על הבית',
      en: 'House Sentences'
    },
    type: 'sentences',
    difficulty: 2,
    prerequisite: ['house'], // Требует изучения слов о доме
    sentences: [
      {
        id: 'house_sent_1',
        english: 'The house is big',
        hebrew: 'הבית גדול',
        image: '🏠',
        difficulty: 2,
        category: 'house',
        words: ['house']
      },
      {
        id: 'house_sent_2',
        english: 'The door is open',
        hebrew: 'הדלת פתוחה',
        image: '🚪',
        difficulty: 2,
        category: 'house',
        words: ['door']
      },
      {
        id: 'house_sent_3',
        english: 'The window is clean',
        hebrew: 'החלון נקי',
        image: '🪟',
        difficulty: 2,
        category: 'house',
        words: ['window']
      },
      {
        id: 'house_sent_4',
        english: 'The bed is comfortable',
        hebrew: 'המיטה נוחה',
        image: '🛏️',
        difficulty: 3,
        category: 'house',
        words: ['bed']
      },
      {
        id: 'house_sent_5',
        english: 'The kitchen is beautiful',
        hebrew: 'המטבח יפה',
        image: '🍳',
        difficulty: 3,
        category: 'house',
        words: ['kitchen']
      }
    ]
  },
  
  // Уровень 4: Предложения о школе
  schoolSentences: {
    id: 'schoolSentences',
    name: {
      he: 'משפטים על בית הספר',
      en: 'School Sentences'
    },
    type: 'sentences',
    difficulty: 2,
    prerequisite: ['school'], // Требует изучения слов о школе
    sentences: [
      {
        id: 'school_sent_1',
        english: 'The book is on the table',
        hebrew: 'הספר על השולחן',
        image: '📚',
        difficulty: 2,
        category: 'school',
        words: ['book', 'table']
      },
      {
        id: 'school_sent_2',
        english: 'The teacher is good',
        hebrew: 'המורה טובה',
        image: '👩‍🏫',
        difficulty: 2,
        category: 'school',
        words: ['teacher']
      },
      {
        id: 'school_sent_3',
        english: 'The student is learning',
        hebrew: 'התלמיד לומד',
        image: '👨‍🎓',
        difficulty: 3,
        category: 'school',
        words: ['student']
      },
      {
        id: 'school_sent_4',
        english: 'The classroom is big',
        hebrew: 'הכיתה גדולה',
        image: '🏫',
        difficulty: 3,
        category: 'school',
        words: ['classroom']
      },
      {
        id: 'school_sent_5',
        english: 'The lesson is interesting',
        hebrew: 'השיעור מעניין',
        image: '📖',
        difficulty: 3,
        category: 'school',
        words: ['lesson']
      }
    ]
  }
};

// Функция для получения слов из уровня
export const getWordsFromLevel = (levelId, count = null) => {
  const level = gameData[levelId];
  if (!level) return [];
  
  const items = level.words || level.sentences || [];
  
  if (count && count < items.length) {
    return shuffleArray([...items]).slice(0, count);
  }
  
  return [...items];
};

// Функция для перемешивания массива
export const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Функция для проверки доступности уровня
export const isLevelAvailable = (levelId, completedLevels = []) => {
  const level = gameData[levelId];
  if (!level || !level.prerequisite) return true;
  
  return level.prerequisite.every(prereq => completedLevels.includes(prereq));
};

// Функция для получения следующего доступного уровня
export const getNextAvailableLevel = (completedLevels = []) => {
  const levelOrder = ['house', 'school', 'houseSentences', 'schoolSentences'];
  
  for (const levelId of levelOrder) {
    if (!completedLevels.includes(levelId) && isLevelAvailable(levelId, completedLevels)) {
      return levelId;
    }
  }
  
  return null; // Все уровни пройдены
};

// Функция для получения прогресса игры
export const getGameProgress = (completedLevels = []) => {
  const totalLevels = Object.keys(gameData).length;
  const completedCount = completedLevels.length;
  
  return {
    completed: completedCount,
    total: totalLevels,
    percentage: Math.round((completedCount / totalLevels) * 100)
  };
};

// Экспорт порядка уровней для UI
export const LEVEL_ORDER = ['house', 'school', 'houseSentences', 'schoolSentences'];
