import React, { useEffect, useState } from 'react';
import { getText, LANGUAGES } from '../i18n/translations';
import { gameData, getWordsFromLevel } from '../data/gameData';
import { GAME_MODES, gameActions, useGameLogic } from '../store/gameStore';

const GameScreen = ({ 
  gameState, 
  dispatch, 
  onGameComplete, 
  onBack 
}) => {
  const { 
    language, 
    currentLevel, 
    gameMode, 
    currentItems, 
    currentItemIndex, 
    score, 
    streak, 
    showTranslation,
    settings 
  } = gameState;
  
  const isRTL = language === LANGUAGES.HE;
  const [fadeAnim, setFadeAnim] = useState(1);
  const gameLogic = useGameLogic(gameState, dispatch);

  useEffect(() => {
    if (currentLevel && currentItems.length === 0) {
      initializeLevel();
    }
  }, [currentLevel]);

  const initializeLevel = () => {
    const items = getWordsFromLevel(currentLevel);
    dispatch(gameActions.setCurrentItems(items));
  };

  const getCurrentItem = () => {
    return currentItems[currentItemIndex];
  };

  const animateTransition = () => {
    setFadeAnim(0);
    setTimeout(() => setFadeAnim(1), 300);
  };

  const playFeedback = (isCorrect) => {
    if (settings.vibrationEnabled && navigator.vibrate) {
      if (isCorrect) {
        navigator.vibrate(100);
      } else {
        navigator.vibrate([0, 200, 100, 200]);
      }
    }
  };

  const handleAnswer = (isCorrect) => {
    const currentItem = getCurrentItem();
    if (!currentItem) return;

    playFeedback(isCorrect);
    const result = gameLogic.handleAnswer(isCorrect);

    if (result) {
      // Правильный ответ - показать перевод и перейти дальше
      setTimeout(() => {
        nextItem();
      }, 2000);
    } else {
      // Неправильный ответ - показать мотивационное сообщение
      const motivationalMessages = [
        language === LANGUAGES.HE ? 'נסה שוב! אתה יכול!' : 'Try again! You can do it!',
        language === LANGUAGES.HE ? 'לא נורא, זה חלק מהלמידה!' : 'It\'s okay, it\'s part of learning!',
        language === LANGUAGES.HE ? 'המשך לנסות, אתה משתפר!' : 'Keep trying, you\'re improving!',
      ];
      
      const randomMessage = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];
      
      alert(`${getText('tryAgain', language)}\n\n${randomMessage}`);
      dispatch(gameActions.setShowTranslation(false));
    }
  };

  const nextItem = () => {
    animateTransition();
    
    if (currentItemIndex < currentItems.length - 1) {
      dispatch(gameActions.setCurrentItemIndex(currentItemIndex + 1));
    } else {
      completeLevel();
    }
  };

  const completeLevel = () => {
    const levelData = gameData[currentLevel];
    const levelName = levelData?.name[language] || levelData?.name.en;
    const bonusPoints = streak * 5;
    
    dispatch(gameActions.setScore(score + bonusPoints));
    dispatch(gameActions.completeLevel(currentLevel));

    alert(`${getText('congratulations', language)}\n\n${getText('levelCompleted', language)} "${levelName}"!\n\n${language === LANGUAGES.HE ? 'בונוס' : 'Bonus'}: +${bonusPoints} ${getText('score', language)}`);
    
    onGameComplete();
  };

  const showHint = () => {
    const currentItem = getCurrentItem();
    if (!currentItem) return;

    const hintMessage = `${getText('hintText', language)} "${currentItem.english[0].toUpperCase()}" ${getText('andMeans', language)} "${currentItem.hebrew}"`;
    
    alert(`${getText('hint', language)}\n\n${hintMessage}`);
    dispatch(gameActions.setShowTranslation(true));
  };

  const toggleTranslation = () => {
    gameLogic.toggleTranslation();
  };

  if (!currentLevel || currentItems.length === 0) {
    return (
      <div className="loading-container">
        <p className={`loading-text ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
          {language === LANGUAGES.HE ? 'טוען...' : 'Loading...'}
        </p>
      </div>
    );
  }

  const currentItem = getCurrentItem();
  const levelData = gameData[currentLevel];
  const levelName = levelData?.name[language] || levelData?.name.en;
  const isLearningMode = gameMode === GAME_MODES.LEARNING || gameMode === GAME_MODES.SENTENCE_LEARNING;
  const isSentenceMode = gameMode === GAME_MODES.SENTENCE_LEARNING || gameMode === GAME_MODES.SENTENCE_TESTING;

  return (
    <div className={`game-screen ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Заголовок */}
      <div className="header">
        <button className="back-button" onClick={onBack}>
          <span className="back-button-text">
            {isRTL ? '◀' : '▶'}
          </span>
        </button>
        
        <div className="header-info">
          <h2 className={`level-text ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
            {levelName}
          </h2>
          <p className={`mode-text ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
            {isLearningMode ? 
              (isSentenceMode ? 
                (language === LANGUAGES.HE ? '📝 למידת משפטים' : '📝 Learning Sentences') :
                (language === LANGUAGES.HE ? '📚 למידה' : '📚 Learning')
              ) :
              (isSentenceMode ?
                (language === LANGUAGES.HE ? '🎯 בחינת משפטים' : '🎯 Testing Sentences') :
                (language === LANGUAGES.HE ? '🎯 בחינה' : '🎯 Testing')
              )
            }
          </p>
        </div>
        
        <div className="score-container">
          <p className={`score-text ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
            {getText('score', language)}: {score}
          </p>
          <p className={`streak-text ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
            {getText('streak', language)}: {streak}
          </p>
        </div>
      </div>

      {/* Карточка слова/предложения */}
      <div className="item-container" style={{ opacity: fadeAnim }}>
        <div className="item-card">
          <div className="item-emoji">{currentItem.image}</div>
          
          <h3 className={`item-english ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
            {currentItem.english}
          </h3>
          
          {showTranslation && (
            <p className={`item-hebrew ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
              {currentItem.hebrew}
            </p>
          )}
        </div>

        {/* Индикатор сложности */}
        <div className="difficulty-container">
          <span className={`difficulty-label ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
            {language === LANGUAGES.HE ? 'רמת קושי:' : 'Difficulty:'}
          </span>
          <div className="difficulty-dots">
            {[1, 2, 3].map(dot => (
              <div 
                key={dot}
                className={`difficulty-dot ${dot <= currentItem.difficulty ? 'difficulty-dot-active' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Элементы управления */}
      <div className="controls-container">
        {isLearningMode ? (
          // Режим изучения
          <div className="learning-controls">
            <button
              className="translation-button"
              onClick={toggleTranslation}>
              <span className={isRTL ? 'rtl-text' : 'ltr-text'}>
                {showTranslation ? getText('hideTranslation', language) : getText('showTranslation', language)}
              </span>
            </button>
            
            <button
              className="next-button"
              onClick={nextItem}>
              <span className={isRTL ? 'rtl-text' : 'ltr-text'}>
                {language === LANGUAGES.HE ? 'הבא ◀' : 'Next ▶'}
              </span>
            </button>
          </div>
        ) : (
          // Режим тестирования
          <div className="testing-controls">
            <button
              className="answer-button know-button"
              onClick={() => handleAnswer(true)}>
              <span className={isRTL ? 'rtl-text' : 'ltr-text'}>
                {getText('know', language)}
              </span>
            </button>
            
            <button
              className="answer-button dont-know-button"
              onClick={() => handleAnswer(false)}>
              <span className={isRTL ? 'rtl-text' : 'ltr-text'}>
                {getText('dontKnow', language)}
              </span>
            </button>
          </div>
        )}

        {/* Кнопка подсказки */}
        <button
          className="hint-button"
          onClick={showHint}>
          <span className={isRTL ? 'rtl-text' : 'ltr-text'}>
            {getText('hint', language)}
          </span>
        </button>
      </div>

      {/* Прогресс */}
      <div className="progress-container">
        <p className={`progress-text ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
          {currentItemIndex + 1} / {currentItems.length}
        </p>
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${((currentItemIndex + 1) / currentItems.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default GameScreen;
