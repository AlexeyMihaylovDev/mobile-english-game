import AsyncStorage from '@react-native-async-storage/async-storage';

// Утилиты для работы с данными игры

// Сохранение прогресса игры
export const saveGameProgress = async (level, score, streak, wordsLearned) => {
  try {
    const progress = {
      level,
      score,
      streak,
      wordsLearned,
      lastPlayed: new Date().toISOString(),
    };
    await AsyncStorage.setItem('gameProgress', JSON.stringify(progress));
    return true;
  } catch (error) {
    console.log('Ошибка сохранения прогресса:', error);
    return false;
  }
};

// Загрузка прогресса игры
export const loadGameProgress = async () => {
  try {
    const progress = await AsyncStorage.getItem('gameProgress');
    if (progress) {
      return JSON.parse(progress);
    }
    return {
      level: 1,
      score: 0,
      streak: 0,
      wordsLearned: 0,
      lastPlayed: null,
    };
  } catch (error) {
    console.log('Ошибка загрузки прогресса:', error);
    return {
      level: 1,
      score: 0,
      streak: 0,
      wordsLearned: 0,
      lastPlayed: null,
    };
  }
};

// Сохранение настроек игры
export const saveGameSettings = async (settings) => {
  try {
    await AsyncStorage.setItem('gameSettings', JSON.stringify(settings));
    return true;
  } catch (error) {
    console.log('Ошибка сохранения настроек:', error);
    return false;
  }
};

// Загрузка настроек игры
export const loadGameSettings = async () => {
  try {
    const settings = await AsyncStorage.getItem('gameSettings');
    if (settings) {
      return JSON.parse(settings);
    }
    return {
      soundEnabled: true,
      vibrationEnabled: true,
      difficulty: 'normal',
      language: 'ru',
    };
  } catch (error) {
    console.log('Ошибка загрузки настроек:', error);
    return {
      soundEnabled: true,
      vibrationEnabled: true,
      difficulty: 'normal',
      language: 'ru',
    };
  }
};

// Получение случайного слова из уровня
export const getRandomWord = (words) => {
  if (!words || words.length === 0) return null;
  const randomIndex = Math.floor(Math.random() * words.length);
  return words[randomIndex];
};

// Перемешивание массива слов
export const shuffleWords = (words) => {
  const shuffled = [...words];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Вычисление очков за ответ
export const calculateScore = (isCorrect, streak, difficulty) => {
  if (!isCorrect) return 0;
  
  let baseScore = 10;
  let streakBonus = streak * 2;
  let difficultyMultiplier = 1;
  
  switch (difficulty) {
    case 1: difficultyMultiplier = 1; break;
    case 2: difficultyMultiplier = 1.2; break;
    case 3: difficultyMultiplier = 1.5; break;
    case 4: difficultyMultiplier = 2; break;
    default: difficultyMultiplier = 1;
  }
  
  return Math.floor((baseScore + streakBonus) * difficultyMultiplier);
};

// Проверка достижения нового уровня
export const checkLevelUp = (currentLevel, wordsLearned) => {
  const wordsPerLevel = 6; // Количество слов в каждом уровне
  const newLevel = Math.floor(wordsLearned / wordsPerLevel) + 1;
  return newLevel > currentLevel ? newLevel : null;
};

// Получение статистики игры
export const getGameStats = async () => {
  try {
    const progress = await loadGameProgress();
    const settings = await loadGameSettings();
    
    return {
      ...progress,
      settings,
      totalPlayTime: await AsyncStorage.getItem('totalPlayTime') || '0',
      gamesPlayed: await AsyncStorage.getItem('gamesPlayed') || '0',
    };
  } catch (error) {
    console.log('Ошибка получения статистики:', error);
    return null;
  }
};

// Сброс всех данных игры
export const resetGameData = async () => {
  try {
    await AsyncStorage.multiRemove([
      'gameProgress',
      'gameSettings',
      'totalPlayTime',
      'gamesPlayed',
    ]);
    return true;
  } catch (error) {
    console.log('Ошибка сброса данных:', error);
    return false;
  }
};

// Форматирование времени игры
export const formatPlayTime = (seconds) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  if (hours > 0) {
    return `${hours}ч ${minutes}м ${secs}с`;
  } else if (minutes > 0) {
    return `${minutes}м ${secs}с`;
  } else {
    return `${secs}с`;
  }
};

// Получение мотивационного сообщения
export const getMotivationalMessage = (streak, level) => {
  const messages = {
    streak: [
      'Отлично! Продолжай в том же духе! 🔥',
      'Невероятно! Ты на правильном пути! ⭐',
      'Потрясающе! Ты настоящий чемпион! 🏆',
      'Фантастика! Твоя память работает отлично! 🧠',
    ],
    level: [
      'Поздравляем с новым уровнем! 🎉',
      'Ты становишься лучше с каждым днем! 📈',
      'Новый уровень - новые возможности! 🚀',
      'Твои знания растут как на дрожжах! 🌱',
    ],
  };
  
  if (streak >= 5) {
    return messages.streak[Math.floor(Math.random() * messages.streak.length)];
  } else if (level > 1) {
    return messages.level[Math.floor(Math.random() * messages.level.length)];
  }
  
  return 'Ты молодец! Продолжай изучать английский! 💪';
};
