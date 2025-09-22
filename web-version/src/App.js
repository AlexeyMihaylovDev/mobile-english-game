import React, { useReducer, useEffect } from 'react';
import './App.css';

// Импорт всех компонентов и систем
import MainMenuScreen from './screens/MainMenuScreen';
import LevelSelectScreen from './screens/LevelSelectScreen';
import GameScreen from './screens/GameScreen';
import SettingsScreen from './screens/SettingsScreen';

// Импорт системы управления состоянием
import { gameReducer, initialGameState, gameActions } from './store/gameStore';
import { LANGUAGES } from './i18n/translations';
import { StorageService } from './services/StorageService';

// Основные экраны приложения
const SCREENS = {
  MAIN_MENU: 'MAIN_MENU',
  LEVEL_SELECT: 'LEVEL_SELECT',
  GAME: 'GAME',
  SETTINGS: 'SETTINGS'
};

const App = () => {
  const [gameState, dispatch] = useReducer(gameReducer, initialGameState);
  const [currentScreen, setCurrentScreen] = React.useState(SCREENS.MAIN_MENU);

  useEffect(() => {
    initializeApp();
  }, []);

  // Настройка RTL для иврита
  useEffect(() => {
    const isRTL = gameState.language === LANGUAGES.HE;
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = gameState.language;
  }, [gameState.language]);

  const initializeApp = async () => {
    try {
      // Загрузка сохраненного прогресса
      const savedProgress = await StorageService.loadGameProgress();
      if (savedProgress) {
        dispatch(gameActions.loadProgress(savedProgress));
      }
    } catch (error) {
      console.log('Ошибка загрузки прогресса:', error);
    }
  };

  const saveProgress = async () => {
    try {
      await StorageService.saveGameProgress({
        language: gameState.language,
        score: gameState.score,
        streak: gameState.streak,
        completedLevels: gameState.completedLevels,
        settings: gameState.settings
      });
    } catch (error) {
      console.log('Ошибка сохранения прогресса:', error);
    }
  };

  // Автосохранение при изменении важных данных
  useEffect(() => {
    if (gameState.score > 0 || gameState.completedLevels.length > 0) {
      saveProgress();
    }
  }, [gameState.score, gameState.completedLevels, gameState.language]);

  const handleScreenChange = (screen) => {
    setCurrentScreen(screen);
  };

  const handleLanguageChange = (language) => {
    dispatch(gameActions.setLanguage(language));
  };

  const handleStartLevel = (levelId, mode) => {
    dispatch(gameActions.setCurrentLevel(levelId));
    dispatch(gameActions.setGameMode(mode));
    setCurrentScreen(SCREENS.GAME);
  };

  const handleGameComplete = () => {
    setCurrentScreen(SCREENS.LEVEL_SELECT);
  };

  const handleResetGame = () => {
    dispatch(gameActions.resetGame());
    StorageService.clearGameProgress();
    setCurrentScreen(SCREENS.MAIN_MENU);
  };

  const renderCurrentScreen = () => {
    const commonProps = {
      gameState,
      dispatch,
      onScreenChange: handleScreenChange,
      onLanguageChange: handleLanguageChange
    };

    switch (currentScreen) {
      case SCREENS.MAIN_MENU:
        return (
          <MainMenuScreen
            {...commonProps}
            onStartGame={() => setCurrentScreen(SCREENS.LEVEL_SELECT)}
            onOpenSettings={() => setCurrentScreen(SCREENS.SETTINGS)}
          />
        );

      case SCREENS.LEVEL_SELECT:
        return (
          <LevelSelectScreen
            {...commonProps}
            onStartLevel={handleStartLevel}
            onBack={() => setCurrentScreen(SCREENS.MAIN_MENU)}
          />
        );

      case SCREENS.GAME:
        return (
          <GameScreen
            {...commonProps}
            onGameComplete={handleGameComplete}
            onBack={() => setCurrentScreen(SCREENS.LEVEL_SELECT)}
          />
        );

      case SCREENS.SETTINGS:
        return (
          <SettingsScreen
            {...commonProps}
            onResetGame={handleResetGame}
            onBack={() => setCurrentScreen(SCREENS.MAIN_MENU)}
          />
        );

      default:
        return <MainMenuScreen {...commonProps} />;
    }
  };

  const isRTL = gameState.language === LANGUAGES.HE;

  return (
    <div className={`app-container ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="gradient">
        <div className={`content ${isRTL ? 'rtl-content' : 'ltr-content'}`}>
          {renderCurrentScreen()}
        </div>
      </div>
    </div>
  );
};

export default App;