// Система управления состоянием игры
import { gameData, getWordsFromLevel, isLevelAvailable, getNextAvailableLevel } from '../data/gameData';

// Типы действий
export const GAME_ACTIONS = {
  SET_LANGUAGE: 'SET_LANGUAGE',
  SET_CURRENT_LEVEL: 'SET_CURRENT_LEVEL',
  SET_GAME_MODE: 'SET_GAME_MODE',
  SET_CURRENT_ITEMS: 'SET_CURRENT_ITEMS',
  SET_CURRENT_ITEM_INDEX: 'SET_CURRENT_ITEM_INDEX',
  SET_SCORE: 'SET_SCORE',
  SET_STREAK: 'SET_STREAK',
  SET_GAME_STARTED: 'SET_GAME_STARTED',
  SET_SHOW_TRANSLATION: 'SET_SHOW_TRANSLATION',
  COMPLETE_LEVEL: 'COMPLETE_LEVEL',
  RESET_GAME: 'RESET_GAME',
  LOAD_PROGRESS: 'LOAD_PROGRESS',
  UPDATE_SETTINGS: 'UPDATE_SETTINGS'
};

// Режимы игры
export const GAME_MODES = {
  LEARNING: 'learning',
  TESTING: 'testing',
  SENTENCE_LEARNING: 'sentence_learning',
  SENTENCE_TESTING: 'sentence_testing'
};

// Начальное состояние
export const initialGameState = {
  language: 'he', // Иврит по умолчанию
  currentLevel: null,
  gameMode: GAME_MODES.LEARNING,
  currentItems: [],
  currentItemIndex: 0,
  score: 0,
  streak: 0,
  gameStarted: false,
  showTranslation: false,
  completedLevels: [],
  settings: {
    soundEnabled: true,
    vibrationEnabled: true
  }
};

// Редьюсер для управления состоянием
export const gameReducer = (state, action) => {
  switch (action.type) {
    case GAME_ACTIONS.SET_LANGUAGE:
      return {
        ...state,
        language: action.payload
      };
      
    case GAME_ACTIONS.SET_CURRENT_LEVEL:
      return {
        ...state,
        currentLevel: action.payload
      };
      
    case GAME_ACTIONS.SET_GAME_MODE:
      return {
        ...state,
        gameMode: action.payload
      };
      
    case GAME_ACTIONS.SET_CURRENT_ITEMS:
      return {
        ...state,
        currentItems: action.payload,
        currentItemIndex: 0,
        showTranslation: false
      };
      
    case GAME_ACTIONS.SET_CURRENT_ITEM_INDEX:
      return {
        ...state,
        currentItemIndex: action.payload,
        showTranslation: false
      };
      
    case GAME_ACTIONS.SET_SCORE:
      return {
        ...state,
        score: action.payload
      };
      
    case GAME_ACTIONS.SET_STREAK:
      return {
        ...state,
        streak: action.payload
      };
      
    case GAME_ACTIONS.SET_GAME_STARTED:
      return {
        ...state,
        gameStarted: action.payload
      };
      
    case GAME_ACTIONS.SET_SHOW_TRANSLATION:
      return {
        ...state,
        showTranslation: action.payload
      };
      
    case GAME_ACTIONS.COMPLETE_LEVEL:
      const newCompletedLevels = [...state.completedLevels];
      if (!newCompletedLevels.includes(action.payload)) {
        newCompletedLevels.push(action.payload);
      }
      
      return {
        ...state,
        completedLevels: newCompletedLevels,
        currentLevel: null,
        currentItems: [],
        currentItemIndex: 0,
        gameStarted: false
      };
      
    case GAME_ACTIONS.RESET_GAME:
      return {
        ...initialGameState,
        language: state.language,
        settings: state.settings
      };
      
    case GAME_ACTIONS.LOAD_PROGRESS:
      return {
        ...state,
        ...action.payload
      };
      
    case GAME_ACTIONS.UPDATE_SETTINGS:
      return {
        ...state,
        settings: { ...state.settings, ...action.payload }
      };
      
    default:
      return state;
  }
};

// Действия для управления состоянием
export const gameActions = {
  setLanguage: (language) => ({
    type: GAME_ACTIONS.SET_LANGUAGE,
    payload: language
  }),
  
  setCurrentLevel: (level) => ({
    type: GAME_ACTIONS.SET_CURRENT_LEVEL,
    payload: level
  }),
  
  setGameMode: (mode) => ({
    type: GAME_ACTIONS.SET_GAME_MODE,
    payload: mode
  }),
  
  setCurrentItems: (items) => ({
    type: GAME_ACTIONS.SET_CURRENT_ITEMS,
    payload: items
  }),
  
  setCurrentItemIndex: (index) => ({
    type: GAME_ACTIONS.SET_CURRENT_ITEM_INDEX,
    payload: index
  }),
  
  setScore: (score) => ({
    type: GAME_ACTIONS.SET_SCORE,
    payload: score
  }),
  
  setStreak: (streak) => ({
    type: GAME_ACTIONS.SET_STREAK,
    payload: streak
  }),
  
  setGameStarted: (started) => ({
    type: GAME_ACTIONS.SET_GAME_STARTED,
    payload: started
  }),
  
  setShowTranslation: (show) => ({
    type: GAME_ACTIONS.SET_SHOW_TRANSLATION,
    payload: show
  }),
  
  completeLevel: (levelId) => ({
    type: GAME_ACTIONS.COMPLETE_LEVEL,
    payload: levelId
  }),
  
  resetGame: () => ({
    type: GAME_ACTIONS.RESET_GAME
  }),
  
  loadProgress: (progress) => ({
    type: GAME_ACTIONS.LOAD_PROGRESS,
    payload: progress
  }),
  
  updateSettings: (settings) => ({
    type: GAME_ACTIONS.UPDATE_SETTINGS,
    payload: settings
  })
};

// Хуки для работы с игрой
export const useGameLogic = (state, dispatch) => {
  // Начать уровень
  const startLevel = (levelId, mode = GAME_MODES.LEARNING) => {
    if (!isLevelAvailable(levelId, state.completedLevels)) {
      return false;
    }
    
    const items = getWordsFromLevel(levelId);
    dispatch(gameActions.setCurrentLevel(levelId));
    dispatch(gameActions.setGameMode(mode));
    dispatch(gameActions.setCurrentItems(items));
    dispatch(gameActions.setGameStarted(true));
    return true;
  };
  
  // Перейти к следующему элементу
  const nextItem = () => {
    if (state.currentItemIndex < state.currentItems.length - 1) {
      dispatch(gameActions.setCurrentItemIndex(state.currentItemIndex + 1));
    } else {
      // Уровень завершен
      completeCurrentLevel();
    }
  };
  
  // Завершить текущий уровень
  const completeCurrentLevel = () => {
    if (state.currentLevel) {
      dispatch(gameActions.completeLevel(state.currentLevel));
      
      // Проверить, есть ли следующий доступный уровень
      const nextLevel = getNextAvailableLevel(state.completedLevels);
      if (nextLevel) {
        // Автоматически предложить следующий уровень
        return nextLevel;
      }
    }
    return null;
  };
  
  // Обработать ответ
  const handleAnswer = (isCorrect) => {
    if (isCorrect) {
      const points = calculateScore(isCorrect, state.streak, getCurrentItem()?.difficulty || 1);
      dispatch(gameActions.setScore(state.score + points));
      dispatch(gameActions.setStreak(state.streak + 1));
    } else {
      dispatch(gameActions.setStreak(0));
    }
    
    // Показать перевод на короткое время
    dispatch(gameActions.setShowTranslation(true));
    
    return isCorrect;
  };
  
  // Получить текущий элемент
  const getCurrentItem = () => {
    return state.currentItems[state.currentItemIndex];
  };
  
  // Переключить показ перевода
  const toggleTranslation = () => {
    dispatch(gameActions.setShowTranslation(!state.showTranslation));
  };
  
  return {
    startLevel,
    nextItem,
    completeCurrentLevel,
    handleAnswer,
    getCurrentItem,
    toggleTranslation
  };
};

// Функция для расчета очков
const calculateScore = (isCorrect, streak, difficulty) => {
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
