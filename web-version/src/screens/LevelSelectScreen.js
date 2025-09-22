import React from 'react';
import { getText, LANGUAGES } from '../i18n/translations';
import { gameData, isLevelAvailable, LEVEL_ORDER } from '../data/gameData';
import { GAME_MODES } from '../store/gameStore';

const LevelSelectScreen = ({ 
  gameState, 
  onStartLevel, 
  onBack 
}) => {
  const { language, completedLevels } = gameState;
  const isRTL = language === LANGUAGES.HE;

  const renderLevelCard = (levelId, index) => {
    const level = gameData[levelId];
    if (!level) return null;

    const isCompleted = completedLevels.includes(levelId);
    const isAvailable = isLevelAvailable(levelId, completedLevels);
    const isLocked = !isAvailable && !isCompleted;

    const levelName = level.name[language] || level.name.en;
    const itemCount = (level.words || level.sentences || []).length;
    const levelType = level.type === 'sentences' ? 
      (language === LANGUAGES.HE ? 'משפטים' : 'Sentences') :
      (language === LANGUAGES.HE ? 'מילים' : 'Words');

    return (
      <div key={levelId} className="level-card">
        {/* Заголовок уровня */}
        <div className="level-header">
          <span className={`level-number ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
            {language === LANGUAGES.HE ? `שלב ${index + 1}` : `Level ${index + 1}`}
          </span>
          <div className="level-status">
            {isCompleted && <span className="status-icon">✅</span>}
            {isLocked && <span className="status-icon">🔒</span>}
            {isAvailable && !isCompleted && <span className="status-icon">⭐</span>}
          </div>
        </div>

        {/* Информация об уровне */}
        <h3 className={`level-title ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
          {levelName}
        </h3>
        
        <p className={`level-info ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
          {itemCount} {levelType}
        </p>

        {/* Индикатор сложности */}
        <div className="difficulty-container">
          <span className={`difficulty-label ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
            {language === LANGUAGES.HE ? 'רמת קושי:' : 'Difficulty:'}
          </span>
          <div className="difficulty-dots">
            {[1, 2, 3].map(dot => (
              <div 
                key={dot}
                className={`difficulty-dot ${dot <= level.difficulty ? 'difficulty-dot-active' : ''}`}
              />
            ))}
          </div>
        </div>

        {/* Кнопки действий */}
        <div className="level-actions">
          {!isLocked && (
            <>
              <button
                className="action-button learn-button"
                onClick={() => onStartLevel(levelId, GAME_MODES.LEARNING)}>
                <span className={isRTL ? 'rtl-text' : 'ltr-text'}>
                  📚 {getText('learningMode', language)}
                </span>
              </button>

              {(isCompleted || level.type === 'words') && (
                <button
                  className="action-button test-button"
                  onClick={() => onStartLevel(
                    levelId, 
                    level.type === 'sentences' ? GAME_MODES.SENTENCE_TESTING : GAME_MODES.TESTING
                  )}>
                  <span className={isRTL ? 'rtl-text' : 'ltr-text'}>
                    🎯 {getText('testingMode', language)}
                  </span>
                </button>
              )}
            </>
          )}

          {isLocked && (
            <div className="locked-info">
              <p className={`locked-text ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
                {language === LANGUAGES.HE 
                  ? 'השלם את השלבים הקודמים כדי לפתוח'
                  : 'Complete previous levels to unlock'}
              </p>
            </div>
          )}
        </div>

        {/* Предварительные требования */}
        {level.prerequisite && level.prerequisite.length > 0 && (
          <div className="prerequisite-container">
            <span className={`prerequisite-label ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
              {language === LANGUAGES.HE ? 'דרוש:' : 'Requires:'}
            </span>
            <div className="prerequisite-list">
              {level.prerequisite.map(prereqId => {
                const prereqLevel = gameData[prereqId];
                const prereqName = prereqLevel?.name[language] || prereqLevel?.name.en;
                const isPrereqCompleted = completedLevels.includes(prereqId);
                
                return (
                  <span 
                    key={prereqId}
                    className={`prerequisite-item ${isRTL ? 'rtl-text' : 'ltr-text'} ${isPrereqCompleted ? 'prerequisite-completed' : ''}`}>
                    {isPrereqCompleted ? '✅' : '⏳'} {prereqName}
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={`level-select-screen ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Заголовок */}
      <div className="header">
        <button className="back-button" onClick={onBack}>
          <span className="back-button-text">
            {isRTL ? '◀' : '▶'}
          </span>
        </button>
        
        <h2 className={`title ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
          {language === LANGUAGES.HE ? 'בחר שלב' : 'Select Level'}
        </h2>
        
        <div className="spacer" />
      </div>

      {/* Инструкция */}
      <div className="instruction-container">
        <p className={`instruction-text ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
          {language === LANGUAGES.HE 
            ? 'תחילה למד מילים, אחר כך עבור למבחן'
            : 'First learn words, then take the test'}
        </p>
      </div>

      {/* Список уровней */}
      <div className="levels-list">
        {LEVEL_ORDER.map((levelId, index) => renderLevelCard(levelId, index))}
      </div>

      {/* Информация о прогрессе */}
      <div className="progress-info">
        <p className={`progress-text ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
          {language === LANGUAGES.HE 
            ? `הושלמו ${completedLevels.length} מתוך ${LEVEL_ORDER.length} שלבים`
            : `Completed ${completedLevels.length} of ${LEVEL_ORDER.length} levels`}
        </p>
      </div>
    </div>
  );
};

export default LevelSelectScreen;
