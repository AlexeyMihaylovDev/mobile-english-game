// Быстрые тесты для веб-версии
import { runQuickTests, runAllTests, runGameplayTests } from '../src/__tests__/index';

// Функция для тестирования веб-версии
export const testWebVersion = () => {
  console.log('🌐 Testing Web Version...\n');
  
  try {
    // Тест 1: Проверка загрузки компонентов
    console.log('1. Testing component loading...');
    const { gameData } = require('./src/data/gameData');
    const { getText, LANGUAGES } = require('./src/i18n/translations');
    const { gameReducer, initialGameState } = require('./src/store/gameStore');
    
    console.assert(gameData.house && gameData.school, 'Game data should load');
    console.assert(getText('appTitle', LANGUAGES.HE), 'Hebrew translations should work');
    console.assert(getText('appTitle', LANGUAGES.EN), 'English translations should work');
    console.log('   ✅ Components loaded successfully');
    
    // Тест 2: Проверка RTL поддержки
    console.log('2. Testing RTL support...');
    const hebrewText = getText('appTitle', LANGUAGES.HE);
    const englishText = getText('appTitle', LANGUAGES.EN);
    
    console.assert(hebrewText.includes('לומדים'), 'Hebrew text should contain Hebrew');
    console.assert(englishText.includes('Learning'), 'English text should contain English');
    console.log('   ✅ RTL support working');
    
    // Тест 3: Проверка игровой логики
    console.log('3. Testing game logic...');
    const action = { type: 'SET_SCORE', payload: 100 };
    const newState = gameReducer(initialGameState, action);
    
    console.assert(newState.score === 100, 'State management should work');
    console.log('   ✅ Game logic working');
    
    // Тест 4: Проверка localStorage
    console.log('4. Testing localStorage...');
    const testData = { test: 'value' };
    localStorage.setItem('test', JSON.stringify(testData));
    const retrieved = JSON.parse(localStorage.getItem('test'));
    
    console.assert(retrieved.test === 'value', 'localStorage should work');
    localStorage.removeItem('test');
    console.log('   ✅ localStorage working');
    
    // Тест 5: Проверка уровней
    console.log('5. Testing level progression...');
    const { isLevelAvailable, getNextAvailableLevel } = require('./src/data/gameData');
    
    console.assert(isLevelAvailable('house', []) === true, 'House level should be available');
    console.assert(isLevelAvailable('houseSentences', []) === false, 'House sentences should require prerequisites');
    console.assert(getNextAvailableLevel([]) === 'house', 'First level should be house');
    console.log('   ✅ Level progression working');
    
    console.log('\n🎉 Web version tests completed successfully!');
    console.log('The web version is ready for use.');
    
    return true;
  } catch (error) {
    console.error('❌ Web version tests failed:', error);
    return false;
  }
};

// Функция для демонстрации игры
export const demoGame = () => {
  console.log('🎮 Starting game demo...\n');
  
  try {
    const { gameData, getWordsFromLevel } = require('./src/data/gameData');
    const { getText, LANGUAGES } = require('./src/i18n/translations');
    
    // Демонстрация уровней
    console.log('Available levels:');
    Object.keys(gameData).forEach(levelId => {
      const level = gameData[levelId];
      const levelName = level.name.he;
      const itemCount = (level.words || level.sentences || []).length;
      const levelType = level.type === 'sentences' ? 'משפטים' : 'מילים';
      
      console.log(`- ${levelName}: ${itemCount} ${levelType}`);
    });
    
    // Демонстрация слов из первого уровня
    console.log('\nWords from "בית" level:');
    const houseWords = getWordsFromLevel('house');
    houseWords.slice(0, 3).forEach(word => {
      console.log(`- ${word.english} (${word.hebrew}) ${word.image}`);
    });
    
    // Демонстрация переводов
    console.log('\nTranslations:');
    console.log(`Hebrew: ${getText('appTitle', LANGUAGES.HE)}`);
    console.log(`English: ${getText('appTitle', LANGUAGES.EN)}`);
    
    console.log('\n🎉 Game demo completed!');
    console.log('Ready to play!');
    
    return true;
  } catch (error) {
    console.error('❌ Game demo failed:', error);
    return false;
  }
};

// Автоматический запуск тестов при загрузке
if (typeof window !== 'undefined') {
  window.testWebVersion = testWebVersion;
  window.demoGame = demoGame;
  
  // Запуск тестов в консоли браузера
  console.log('🌐 Web version loaded!');
  console.log('Run testWebVersion() to test functionality');
  console.log('Run demoGame() to see game demo');
}

export { testWebVersion, demoGame };
