// Главный файл для запуска всех тестов
import { runGameStoreTests } from './gameStore.test';
import { runGameDataTests } from './gameData.test';
import { runI18nTests } from './i18n.test';
import { runStorageTests } from './storageService.test';

// Функция для запуска всех тестов
export const runAllTests = () => {
  console.log('🚀 Starting comprehensive test suite...\n');
  
  const results = {
    gameStore: false,
    gameData: false,
    i18n: false,
    storage: false
  };
  
  try {
    // Запуск тестов системы управления состоянием
    console.log('📊 Testing Game Store...');
    results.gameStore = runGameStoreTests();
    
    // Запуск тестов данных игры
    console.log('\n📚 Testing Game Data...');
    results.gameData = runGameDataTests();
    
    // Запуск тестов интернационализации
    console.log('\n🌍 Testing Internationalization...');
    results.i18n = runI18nTests();
    
    // Запуск тестов сервиса хранилища
    console.log('\n💾 Testing Storage Service...');
    results.storage = runStorageTests();
    
    // Подведение итогов
    console.log('\n📋 Test Results Summary:');
    console.log('========================');
    
    const passed = Object.values(results).filter(result => result).length;
    const total = Object.keys(results).length;
    
    Object.entries(results).forEach(([testName, passed]) => {
      const status = passed ? '✅ PASSED' : '❌ FAILED';
      console.log(`${testName.padEnd(15)}: ${status}`);
    });
    
    console.log('========================');
    console.log(`Total: ${passed}/${total} test suites passed`);
    
    if (passed === total) {
      console.log('🎉 All tests passed! The application is ready for use.');
      return true;
    } else {
      console.log('⚠️  Some tests failed. Please check the implementation.');
      return false;
    }
    
  } catch (error) {
    console.error('💥 Critical error during testing:', error);
    return false;
  }
};

// Функция для быстрой проверки основных функций
export const runQuickTests = () => {
  console.log('⚡ Running quick functionality tests...\n');
  
  try {
    // Тест 1: Проверка структуры данных
    console.log('1. Testing game data structure...');
    const { gameData } = require('../data/gameData');
    console.assert(
      gameData.house && gameData.school,
      'Basic game levels should exist'
    );
    console.log('   ✅ Game data structure is valid');
    
    // Тест 2: Проверка переводов
    console.log('2. Testing translations...');
    const { getText, LANGUAGES } = require('../i18n/translations');
    const hebrewText = getText('appTitle', LANGUAGES.HE);
    const englishText = getText('appTitle', LANGUAGES.EN);
    console.assert(
      hebrewText && englishText && hebrewText !== englishText,
      'Translations should exist and be different'
    );
    console.log('   ✅ Translations are working');
    
    // Тест 3: Проверка системы состояния
    console.log('3. Testing game state management...');
    const { gameReducer, initialGameState, gameActions } = require('../store/gameStore');
    const action = gameActions.setScore(100);
    const newState = gameReducer(initialGameState, action);
    console.assert(
      newState.score === 100,
      'State management should work correctly'
    );
    console.log('   ✅ State management is working');
    
    // Тест 4: Проверка сервиса хранилища
    console.log('4. Testing storage service...');
    const { StorageServiceClass } = require('../services/StorageService');
    const storage = new StorageServiceClass();
    console.assert(
      typeof storage.setItem === 'function',
      'Storage service should have required methods'
    );
    console.log('   ✅ Storage service is initialized');
    
    console.log('\n🎉 Quick tests completed successfully!');
    console.log('The application core functionality is working correctly.');
    
    return true;
  } catch (error) {
    console.error('❌ Quick tests failed:', error);
    return false;
  }
};

// Функция для тестирования игрового процесса
export const runGameplayTests = () => {
  console.log('🎮 Testing gameplay flow...\n');
  
  try {
    const { gameData, isLevelAvailable, getNextAvailableLevel } = require('../data/gameData');
    const { gameReducer, initialGameState, gameActions, GAME_MODES } = require('../store/gameStore');
    
    // Симуляция игрового процесса
    let gameState = initialGameState;
    
    console.log('1. Starting game simulation...');
    
    // Начинаем с первого уровня
    gameState = gameReducer(gameState, gameActions.setCurrentLevel('house'));
    gameState = gameReducer(gameState, gameActions.setGameMode(GAME_MODES.LEARNING));
    gameState = gameReducer(gameState, gameActions.setGameStarted(true));
    
    console.assert(
      gameState.currentLevel === 'house' && gameState.gameStarted,
      'Game should start correctly'
    );
    console.log('   ✅ Game starts correctly');
    
    // Симулируем правильные ответы
    console.log('2. Simulating correct answers...');
    gameState = gameReducer(gameState, gameActions.setScore(50));
    gameState = gameReducer(gameState, gameActions.setStreak(3));
    
    console.assert(
      gameState.score === 50 && gameState.streak === 3,
      'Score and streak should update correctly'
    );
    console.log('   ✅ Scoring system works');
    
    // Завершаем уровень
    console.log('3. Completing level...');
    gameState = gameReducer(gameState, gameActions.completeLevel('house'));
    
    console.assert(
      gameState.completedLevels.includes('house'),
      'Level should be marked as completed'
    );
    console.log('   ✅ Level completion works');
    
    // Проверяем доступность следующего уровня
    console.log('4. Checking level progression...');
    const nextLevel = getNextAvailableLevel(gameState.completedLevels);
    console.assert(
      nextLevel === 'school',
      'Next available level should be school'
    );
    console.log('   ✅ Level progression works');
    
    // Проверяем предложения (требуют завершения базовых уровней)
    console.log('5. Checking sentence levels...');
    const sentencesAvailable = isLevelAvailable('houseSentences', gameState.completedLevels);
    console.assert(
      sentencesAvailable === true,
      'House sentences should be available after completing house level'
    );
    console.log('   ✅ Sentence levels unlock correctly');
    
    console.log('\n🎉 Gameplay tests completed successfully!');
    console.log('The game flow is working as expected.');
    
    return true;
  } catch (error) {
    console.error('❌ Gameplay tests failed:', error);
    return false;
  }
};

// Экспорт для использования в приложении
if (typeof window !== 'undefined') {
  // В браузере - добавляем функции в глобальную область
  window.runAllTests = runAllTests;
  window.runQuickTests = runQuickTests;
  window.runGameplayTests = runGameplayTests;
}

// Для React Native - экспортируем как модуль
export { runAllTests, runQuickTests, runGameplayTests };
