// Простой скрипт для тестирования веб-версии (CommonJS версия)
console.log('🌐 Web Version Test Script');
console.log('========================');

// Проверка основных компонентов
try {
  console.log('✅ Checking imports...');
  
  // Проверка данных игры
  const gameData = require('./src/data/gameData').gameData;
  console.log(`✅ Game data loaded: ${Object.keys(gameData).length} levels`);
  
  // Проверка переводов
  const { getText, LANGUAGES } = require('./src/i18n/translations');
  const hebrewTitle = getText('appTitle', LANGUAGES.HE);
  const englishTitle = getText('appTitle', LANGUAGES.EN);
  console.log(`✅ Translations working: "${hebrewTitle}" / "${englishTitle}"`);
  
  // Проверка состояния
  const { gameReducer, initialGameState } = require('./src/store/gameStore');
  console.log('✅ State management loaded');
  
  // Проверка хранилища
  const { StorageService } = require('./src/services/StorageService');
  console.log('✅ Storage service loaded');
  
  // Проверка localStorage
  if (typeof window !== 'undefined' && window.localStorage) {
    localStorage.setItem('test', 'value');
    const test = localStorage.getItem('test');
    localStorage.removeItem('test');
    console.log('✅ localStorage working');
  } else {
    console.log('⚠️ localStorage not available (Node.js environment)');
  }
  
  console.log('\n🎉 All tests passed! Web version is ready.');
  
} catch (error) {
  console.error('❌ Test failed:', error.message);
  process.exit(1);
}
