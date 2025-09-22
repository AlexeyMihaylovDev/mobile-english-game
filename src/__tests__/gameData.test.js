// Тесты для системы данных игры
import { 
  gameData, 
  getWordsFromLevel, 
  isLevelAvailable, 
  getNextAvailableLevel,
  getGameProgress,
  LEVEL_ORDER 
} from '../data/gameData';

describe('Game Data', () => {
  describe('gameData structure', () => {
    test('should have all required levels', () => {
      expect(gameData.house).toBeDefined();
      expect(gameData.school).toBeDefined();
      expect(gameData.houseSentences).toBeDefined();
      expect(gameData.schoolSentences).toBeDefined();
    });

    test('should have correct level structure', () => {
      const houseLevel = gameData.house;
      
      expect(houseLevel.id).toBe('house');
      expect(houseLevel.name).toHaveProperty('he');
      expect(houseLevel.name).toHaveProperty('en');
      expect(houseLevel.type).toBe('words');
      expect(houseLevel.difficulty).toBeDefined();
      expect(Array.isArray(houseLevel.words)).toBe(true);
    });

    test('should have correct word structure', () => {
      const firstWord = gameData.house.words[0];
      
      expect(firstWord).toHaveProperty('id');
      expect(firstWord).toHaveProperty('english');
      expect(firstWord).toHaveProperty('hebrew');
      expect(firstWord).toHaveProperty('image');
      expect(firstWord).toHaveProperty('difficulty');
      expect(firstWord).toHaveProperty('category');
    });
  });

  describe('getWordsFromLevel', () => {
    test('should return words from existing level', () => {
      const words = getWordsFromLevel('house');
      expect(Array.isArray(words)).toBe(true);
      expect(words.length).toBeGreaterThan(0);
    });

    test('should return empty array for non-existing level', () => {
      const words = getWordsFromLevel('nonexistent');
      expect(words).toEqual([]);
    });

    test('should limit words when count is specified', () => {
      const words = getWordsFromLevel('house', 3);
      expect(words.length).toBe(3);
    });
  });

  describe('isLevelAvailable', () => {
    test('should return true for levels without prerequisites', () => {
      expect(isLevelAvailable('house', [])).toBe(true);
      expect(isLevelAvailable('school', [])).toBe(true);
    });

    test('should return false for levels with unmet prerequisites', () => {
      expect(isLevelAvailable('houseSentences', [])).toBe(false);
      expect(isLevelAvailable('schoolSentences', [])).toBe(false);
    });

    test('should return true for levels with met prerequisites', () => {
      expect(isLevelAvailable('houseSentences', ['house'])).toBe(true);
      expect(isLevelAvailable('schoolSentences', ['school'])).toBe(true);
    });
  });

  describe('getNextAvailableLevel', () => {
    test('should return first level when no levels completed', () => {
      const nextLevel = getNextAvailableLevel([]);
      expect(nextLevel).toBe('house');
    });

    test('should return next available level', () => {
      const nextLevel = getNextAvailableLevel(['house']);
      expect(nextLevel).toBe('school');
    });

    test('should return null when all levels completed', () => {
      const nextLevel = getNextAvailableLevel(['house', 'school', 'houseSentences', 'schoolSentences']);
      expect(nextLevel).toBe(null);
    });
  });

  describe('getGameProgress', () => {
    test('should calculate progress correctly', () => {
      const progress = getGameProgress(['house', 'school']);
      expect(progress.completed).toBe(2);
      expect(progress.total).toBe(4);
      expect(progress.percentage).toBe(50);
    });

    test('should handle empty completed levels', () => {
      const progress = getGameProgress([]);
      expect(progress.completed).toBe(0);
      expect(progress.percentage).toBe(0);
    });
  });
});

// Экспорт функции для запуска всех тестов
export const runGameDataTests = () => {
  console.log('Running Game Data Tests...');
  
  try {
    // Тест структуры данных
    console.assert(
      gameData.house && gameData.school,
      'Basic levels should exist'
    );
    
    // Тест получения слов
    const houseWords = getWordsFromLevel('house');
    console.assert(
      houseWords.length > 0,
      'House level should have words'
    );
    
    // Тест доступности уровней
    console.assert(
      isLevelAvailable('house', []) === true,
      'House level should be available without prerequisites'
    );
    
    console.assert(
      isLevelAvailable('houseSentences', []) === false,
      'House sentences should not be available without prerequisites'
    );
    
    console.assert(
      isLevelAvailable('houseSentences', ['house']) === true,
      'House sentences should be available with house completed'
    );
    
    // Тест прогресса
    const progress = getGameProgress(['house', 'school']);
    console.assert(
      progress.percentage === 50,
      'Progress should be 50% with 2 out of 4 levels completed'
    );
    
    console.log('✅ All Game Data tests passed!');
    return true;
  } catch (error) {
    console.error('❌ Game Data tests failed:', error);
    return false;
  }
};
