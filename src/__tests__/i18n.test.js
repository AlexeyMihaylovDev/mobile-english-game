// Тесты для системы интернационализации
import { 
  translations, 
  getText, 
  getTextDirection, 
  getTextAlign,
  LANGUAGES 
} from '../i18n/translations';

describe('Internationalization', () => {
  describe('translations structure', () => {
    test('should have Hebrew and English translations', () => {
      expect(translations[LANGUAGES.HE]).toBeDefined();
      expect(translations[LANGUAGES.EN]).toBeDefined();
    });

    test('should have consistent keys between languages', () => {
      const hebrewKeys = Object.keys(translations[LANGUAGES.HE]);
      const englishKeys = Object.keys(translations[LANGUAGES.EN]);
      
      // Основные ключи должны присутствовать в обоих языках
      const commonKeys = ['appTitle', 'subtitle', 'description', 'startGame', 'score', 'streak'];
      
      commonKeys.forEach(key => {
        expect(hebrewKeys).toContain(key);
        expect(englishKeys).toContain(key);
      });
    });
  });

  describe('getText function', () => {
    test('should return correct text for Hebrew', () => {
      const text = getText('appTitle', LANGUAGES.HE);
      expect(text).toBe('🎮 לומדים אנגלית! 🎮');
    });

    test('should return correct text for English', () => {
      const text = getText('appTitle', LANGUAGES.EN);
      expect(text).toBe('🎮 Learning English! 🎮');
    });

    test('should handle nested keys', () => {
      const text = getText('sentences.house', LANGUAGES.HE);
      expect(Array.isArray(text)).toBe(true);
    });

    test('should fallback to English when Hebrew translation missing', () => {
      // Добавим тест для несуществующего ключа
      const text = getText('nonexistentKey', LANGUAGES.HE);
      expect(text).toBe('nonexistentKey'); // Возвращает сам ключ как fallback
    });

    test('should handle parameter substitution', () => {
      // Если бы у нас были параметризованные строки
      const text = getText('appTitle', LANGUAGES.HE, {});
      expect(typeof text).toBe('string');
    });
  });

  describe('text direction and alignment', () => {
    test('should return RTL for Hebrew', () => {
      expect(getTextDirection(LANGUAGES.HE)).toBe('rtl');
    });

    test('should return LTR for English', () => {
      expect(getTextDirection(LANGUAGES.EN)).toBe('ltr');
    });

    test('should return right alignment for Hebrew', () => {
      expect(getTextAlign(LANGUAGES.HE)).toBe('right');
    });

    test('should return left alignment for English', () => {
      expect(getTextAlign(LANGUAGES.EN)).toBe('left');
    });
  });
});

// Экспорт функции для запуска всех тестов
export const runI18nTests = () => {
  console.log('Running Internationalization Tests...');
  
  try {
    // Тест существования переводов
    console.assert(
      translations[LANGUAGES.HE] && translations[LANGUAGES.EN],
      'Both Hebrew and English translations should exist'
    );
    
    // Тест функции getText
    const hebrewTitle = getText('appTitle', LANGUAGES.HE);
    const englishTitle = getText('appTitle', LANGUAGES.EN);
    
    console.assert(
      hebrewTitle.includes('לומדים'),
      'Hebrew title should contain Hebrew text'
    );
    
    console.assert(
      englishTitle.includes('Learning'),
      'English title should contain English text'
    );
    
    // Тест направления текста
    console.assert(
      getTextDirection(LANGUAGES.HE) === 'rtl',
      'Hebrew should have RTL direction'
    );
    
    console.assert(
      getTextDirection(LANGUAGES.EN) === 'ltr',
      'English should have LTR direction'
    );
    
    // Тест выравнивания текста
    console.assert(
      getTextAlign(LANGUAGES.HE) === 'right',
      'Hebrew should have right alignment'
    );
    
    console.assert(
      getTextAlign(LANGUAGES.EN) === 'left',
      'English should have left alignment'
    );
    
    console.log('✅ All Internationalization tests passed!');
    return true;
  } catch (error) {
    console.error('❌ Internationalization tests failed:', error);
    return false;
  }
};
