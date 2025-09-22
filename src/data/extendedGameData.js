// Дополнительные уровни для расширения игры
export const additionalLevels = {
  level11: {
    name: 'Одежда',
    words: [
      {english: 'shirt', russian: 'рубашка', image: '👕', difficulty: 3},
      {english: 'pants', russian: 'брюки', image: '👖', difficulty: 3},
      {english: 'dress', russian: 'платье', image: '👗', difficulty: 3},
      {english: 'shoes', russian: 'обувь', image: '👟', difficulty: 3},
      {english: 'hat', russian: 'шляпа', image: '👒', difficulty: 4},
      {english: 'jacket', russian: 'куртка', image: '🧥', difficulty: 4},
    ],
  },
  level12: {
    name: 'Погода',
    words: [
      {english: 'sunny', russian: 'солнечно', image: '☀️', difficulty: 3},
      {english: 'rainy', russian: 'дождливо', image: '🌧️', difficulty: 3},
      {english: 'cloudy', russian: 'облачно', image: '☁️', difficulty: 3},
      {english: 'snowy', russian: 'снежно', image: '❄️', difficulty: 3},
      {english: 'windy', russian: 'ветрено', image: '💨', difficulty: 4},
      {english: 'stormy', russian: 'грозно', image: '⛈️', difficulty: 4},
    ],
  },
  level13: {
    name: 'Время',
    words: [
      {english: 'morning', russian: 'утро', image: '🌅', difficulty: 3},
      {english: 'afternoon', russian: 'день', image: '☀️', difficulty: 3},
      {english: 'evening', russian: 'вечер', image: '🌆', difficulty: 3},
      {english: 'night', russian: 'ночь', image: '🌙', difficulty: 3},
      {english: 'midnight', russian: 'полночь', image: '🕛', difficulty: 4},
      {english: 'dawn', russian: 'рассвет', image: '🌄', difficulty: 4},
    ],
  },
  level14: {
    name: 'Эмоции',
    words: [
      {english: 'happy', russian: 'счастливый', image: '😊', difficulty: 3},
      {english: 'sad', russian: 'грустный', image: '😢', difficulty: 3},
      {english: 'angry', russian: 'злой', image: '😠', difficulty: 3},
      {english: 'surprised', russian: 'удивленный', image: '😲', difficulty: 3},
      {english: 'excited', russian: 'взволнованный', image: '🤩', difficulty: 4},
      {english: 'confused', russian: 'запутанный', image: '😕', difficulty: 4},
    ],
  },
  level15: {
    name: 'Действия',
    words: [
      {english: 'run', russian: 'бегать', image: '🏃', difficulty: 3},
      {english: 'jump', russian: 'прыгать', image: '🦘', difficulty: 3},
      {english: 'swim', russian: 'плавать', image: '🏊', difficulty: 3},
      {english: 'dance', russian: 'танцевать', image: '💃', difficulty: 3},
      {english: 'climb', russian: 'лазить', image: '🧗', difficulty: 4},
      {english: 'fly', russian: 'летать', image: '✈️', difficulty: 4},
    ],
  },
};

// Объединенная база данных всех уровней
export const allGameData = {
  ...extendedGameData,
  ...additionalLevels,
};

// Функция для получения случайных слов из любого уровня
export const getRandomWordsFromAnyLevel = (level, count = 6) => {
  const levelData = allGameData[`level${level}`];
  if (!levelData) return [];
  
  const shuffled = [...levelData.words].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

// Функция для получения общего количества уровней
export const getTotalLevels = () => {
  return Object.keys(allGameData).length;
};

// Функция для получения слов по теме
export const getWordsByTheme = (theme) => {
  const themeWords = [];
  Object.values(allGameData).forEach(level => {
    if (level.name.toLowerCase().includes(theme.toLowerCase())) {
      themeWords.push(...level.words);
    }
  });
  return themeWords;
};

// Функция для получения статистики по сложности
export const getDifficultyStats = () => {
  const stats = {1: 0, 2: 0, 3: 0, 4: 0};
  Object.values(allGameData).forEach(level => {
    level.words.forEach(word => {
      stats[word.difficulty]++;
    });
  });
  return stats;
};
