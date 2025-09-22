import React from 'react';
import { getText, LANGUAGES } from '../i18n/translations';
import { getGameProgress, LEVEL_ORDER } from '../data/gameData';

const MainMenuScreen = ({ 
  gameState, 
  onStartGame, 
  onOpenSettings, 
  onLanguageChange 
}) => {
  const { language, completedLevels, score } = gameState;
  const isRTL = language === LANGUAGES.HE;
  const progress = getGameProgress(completedLevels);

  const handleLanguageSwitch = () => {
    const newLanguage = language === LANGUAGES.HE ? LANGUAGES.EN : LANGUAGES.HE;
    onLanguageChange(newLanguage);
  };

  return (
    <div className={`main-menu-screen ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Заголовок */}
      <div className="header">
        <h1 className={`title ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
          {getText('appTitle', language)}
        </h1>
        <p className={`subtitle ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
          {getText('subtitle', language)}
        </p>
        <p className={`description ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
          {getText('description', language)}
        </p>
      </div>

      {/* Статистика прогресса */}
      <div className="progress-section">
        <h2 className={`progress-title ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
          {language === LANGUAGES.HE ? 'ההתקדמות שלך' : 'Your Progress'}
        </h2>
        
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-value">{score}</div>
            <div className={`stat-label ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
              {getText('score', language)}
            </div>
          </div>
          
          <div className="stat-item">
            <div className="stat-value">{completedLevels.length}</div>
            <div className={`stat-label ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
              {language === LANGUAGES.HE ? 'שלבים הושלמו' : 'Levels Completed'}
            </div>
          </div>
          
          <div className="stat-item">
            <div className="stat-value">{progress.percentage}%</div>
            <div className={`stat-label ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
              {language === LANGUAGES.HE ? 'השלמה' : 'Complete'}
            </div>
          </div>
        </div>

        {/* Прогресс-бар */}
        <div className="progress-bar-container">
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${progress.percentage}%` }}
            />
          </div>
          <p className={`progress-text ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
            {progress.completed} / {progress.total} {language === LANGUAGES.HE ? 'שלבים' : 'levels'}
          </p>
        </div>
      </div>

      {/* Кнопки действий */}
      <div className="buttons-container">
        <button 
          className="primary-button" 
          onClick={onStartGame}>
          <span className={isRTL ? 'rtl-text' : 'ltr-text'}>
            {getText('startGame', language)}
          </span>
        </button>

        <button 
          className="secondary-button" 
          onClick={onOpenSettings}>
          <span className={isRTL ? 'rtl-text' : 'ltr-text'}>
            {getText('settings', language)}
          </span>
        </button>
      </div>

      {/* Переключатель языка */}
      <div className="language-section">
        <button 
          className="language-button" 
          onClick={handleLanguageSwitch}>
          <span className="language-button-text">
            {language === LANGUAGES.HE ? 'English' : 'עברית'}
          </span>
        </button>
      </div>

      {/* Информация о следующем уровне */}
      {progress.percentage < 100 && (
        <div className="next-level-info">
          <p className={`next-level-text ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
            {language === LANGUAGES.HE 
              ? 'השלב הבא מחכה לך!' 
              : 'Next level awaits you!'}
          </p>
        </div>
      )}

      {/* Сообщение о завершении */}
      {progress.percentage === 100 && (
        <div className="completion-message">
          <p className={`completion-text ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
            🎉 {language === LANGUAGES.HE 
              ? 'כל הכבוד! השלמת את כל השלבים!' 
              : 'Congratulations! You completed all levels!'}
          </p>
        </div>
      )}
    </div>
  );
};

export default MainMenuScreen;
