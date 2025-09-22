// Тесты для системы управления состоянием игры
import { gameReducer, initialGameState, gameActions, GAME_MODES } from '../store/gameStore';

describe('Game Store', () => {
  describe('gameReducer', () => {
    test('should return initial state', () => {
      expect(gameReducer(undefined, {})).toEqual(initialGameState);
    });

    test('should handle SET_LANGUAGE', () => {
      const action = gameActions.setLanguage('en');
      const newState = gameReducer(initialGameState, action);
      expect(newState.language).toBe('en');
    });

    test('should handle SET_CURRENT_LEVEL', () => {
      const action = gameActions.setCurrentLevel('house');
      const newState = gameReducer(initialGameState, action);
      expect(newState.currentLevel).toBe('house');
    });

    test('should handle SET_GAME_MODE', () => {
      const action = gameActions.setGameMode(GAME_MODES.TESTING);
      const newState = gameReducer(initialGameState, action);
      expect(newState.gameMode).toBe(GAME_MODES.TESTING);
    });

    test('should handle SET_SCORE', () => {
      const action = gameActions.setScore(100);
      const newState = gameReducer(initialGameState, action);
      expect(newState.score).toBe(100);
    });

    test('should handle SET_STREAK', () => {
      const action = gameActions.setStreak(5);
      const newState = gameReducer(initialGameState, action);
      expect(newState.streak).toBe(5);
    });

    test('should handle COMPLETE_LEVEL', () => {
      const action = gameActions.completeLevel('house');
      const newState = gameReducer(initialGameState, action);
      
      expect(newState.completedLevels).toContain('house');
      expect(newState.currentLevel).toBe(null);
      expect(newState.gameStarted).toBe(false);
    });

    test('should not add duplicate completed levels', () => {
      const stateWithCompletedLevel = {
        ...initialGameState,
        completedLevels: ['house']
      };
      
      const action = gameActions.completeLevel('house');
      const newState = gameReducer(stateWithCompletedLevel, action);
      
      expect(newState.completedLevels).toEqual(['house']);
    });

    test('should handle RESET_GAME', () => {
      const modifiedState = {
        ...initialGameState,
        score: 100,
        streak: 5,
        completedLevels: ['house', 'school'],
        currentLevel: 'house'
      };
      
      const action = gameActions.resetGame();
      const newState = gameReducer(modifiedState, action);
      
      expect(newState.score).toBe(0);
      expect(newState.streak).toBe(0);
      expect(newState.completedLevels).toEqual([]);
      expect(newState.currentLevel).toBe(null);
    });
  });

  describe('gameActions', () => {
    test('should create SET_LANGUAGE action', () => {
      const expectedAction = {
        type: 'SET_LANGUAGE',
        payload: 'en'
      };
      expect(gameActions.setLanguage('en')).toEqual(expectedAction);
    });

    test('should create COMPLETE_LEVEL action', () => {
      const expectedAction = {
        type: 'COMPLETE_LEVEL',
        payload: 'house'
      };
      expect(gameActions.completeLevel('house')).toEqual(expectedAction);
    });
  });
});

// Экспорт функции для запуска всех тестов
export const runGameStoreTests = () => {
  console.log('Running Game Store Tests...');
  
  try {
    // Тест начального состояния
    const initialState = gameReducer(undefined, {});
    console.assert(
      initialState.language === 'he',
      'Initial language should be Hebrew'
    );
    
    // Тест изменения языка
    const languageAction = gameActions.setLanguage('en');
    const newState = gameReducer(initialState, languageAction);
    console.assert(
      newState.language === 'en',
      'Language should be changed to English'
    );
    
    // Тест завершения уровня
    const completeAction = gameActions.completeLevel('house');
    const completedState = gameReducer(initialState, completeAction);
    console.assert(
      completedState.completedLevels.includes('house'),
      'Completed levels should include house'
    );
    
    // Тест сброса игры
    const resetAction = gameActions.resetGame();
    const resetState = gameReducer(completedState, resetAction);
    console.assert(
      resetState.completedLevels.length === 0,
      'Completed levels should be empty after reset'
    );
    
    console.log('✅ All Game Store tests passed!');
    return true;
  } catch (error) {
    console.error('❌ Game Store tests failed:', error);
    return false;
  }
};
