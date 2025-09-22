import React from 'react';
import { getText, LANGUAGES } from '../i18n/translations';
import { StorageService } from '../services/StorageService';

const SettingsScreen = ({ 
  gameState, 
  dispatch, 
  onResetGame, 
  onLanguageChange,
  onBack 
}) => {
  const { language, settings, completedLevels, score } = gameState;
  const isRTL = language === LANGUAGES.HE;

  const handleSoundToggle = (value) => {
    const newSettings = { ...settings, soundEnabled: value };
    dispatch({ type: 'UPDATE_SETTINGS', payload: newSettings });
    StorageService.saveSettings(newSettings);
  };

  const handleVibrationToggle = (value) => {
    const newSettings = { ...settings, vibrationEnabled: value };
    dispatch({ type: 'UPDATE_SETTINGS', payload: newSettings });
    StorageService.saveSettings(newSettings);
  };

  const handleResetConfirmation = () => {
    if (confirm(
      language === LANGUAGES.HE 
        ? 'האם אתה בטוח שברצונך לאפס את כל ההתקדמות? פעולה זו לא ניתנת לביטול.'
        : 'Are you sure you want to reset all progress? This action cannot be undone.'
    )) {
      onResetGame();
    }
  };

  const handleExportData = async () => {
    try {
      const data = await StorageService.exportAllData();
      if (data) {
        alert(
          language === LANGUAGES.HE 
            ? 'הנתונים יוצאו בהצלחה. ניתן לשתף או לשמור אותם.'
            : 'Data exported successfully. You can share or save it.'
        );
        // Здесь может быть код для скачивания или копирования данных
        console.log('Exported data:', data);
      }
    } catch (error) {
      alert(
        language === LANGUAGES.HE 
          ? 'שגיאה ביצוא הנתונים'
          : 'Error exporting data'
      );
    }
  };

  return (
    <div className={`settings-screen ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Заголовок */}
      <div className="header">
        <button className="back-button" onClick={onBack}>
          <span className="back-button-text">
            {isRTL ? '◀' : '▶'}
          </span>
        </button>
        
        <h2 className={`title ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
          {getText('settings', language)}
        </h2>
        
        <div className="spacer" />
      </div>

      <div className="content">
        {/* Секция языка */}
        <div className="section">
          <h3 className={`section-title ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
            {language === LANGUAGES.HE ? 'שפה' : 'Language'}
          </h3>
          
          <div className="language-buttons">
            <button
              className={`language-button ${language === LANGUAGES.HE ? 'language-button-active' : ''}`}
              onClick={() => onLanguageChange(LANGUAGES.HE)}>
              <span className="language-button-text">עברית</span>
            </button>
            
            <button
              className={`language-button ${language === LANGUAGES.EN ? 'language-button-active' : ''}`}
              onClick={() => onLanguageChange(LANGUAGES.EN)}>
              <span className="language-button-text">English</span>
            </button>
          </div>
        </div>

        {/* Секция звука и вибрации */}
        <div className="section">
          <h3 className={`section-title ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
            {language === LANGUAGES.HE ? 'הגדרות משחק' : 'Game Settings'}
          </h3>
          
          <div className="setting-item">
            <div className="setting-info">
              <span className={`setting-title ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
                {getText('sound', language)}
              </span>
              <span className={`setting-description ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
                {language === LANGUAGES.HE ? 'הפעל/כבה צלילים' : 'Enable/disable sounds'}
              </span>
            </div>
            
            <label className="switch">
              <input
                type="checkbox"
                checked={settings.soundEnabled}
                onChange={(e) => handleSoundToggle(e.target.checked)}
              />
              <span className="slider"></span>
            </label>
          </div>
          
          <div className="setting-item">
            <div className="setting-info">
              <span className={`setting-title ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
                {getText('vibration', language)}
              </span>
              <span className={`setting-description ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
                {language === LANGUAGES.HE ? 'הפעל/כבה רטט' : 'Enable/disable vibration'}
              </span>
            </div>
            
            <label className="switch">
              <input
                type="checkbox"
                checked={settings.vibrationEnabled}
                onChange={(e) => handleVibrationToggle(e.target.checked)}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        {/* Секция статистики */}
        <div className="section">
          <h3 className={`section-title ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
            {language === LANGUAGES.HE ? 'סטטיסטיקות' : 'Statistics'}
          </h3>
          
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
                {language === LANGUAGES.HE ? 'שלבים' : 'Levels'}
              </div>
            </div>
            
            <div className="stat-item">
              <div className="stat-value">
                {Math.round((completedLevels.length / 4) * 100)}%
              </div>
              <div className={`stat-label ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
                {language === LANGUAGES.HE ? 'השלמה' : 'Complete'}
              </div>
            </div>
          </div>
        </div>

        {/* Секция управления данными */}
        <div className="section">
          <h3 className={`section-title ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
            {language === LANGUAGES.HE ? 'ניהול נתונים' : 'Data Management'}
          </h3>
          
          <button className="action-button" onClick={handleExportData}>
            <span className={`action-button-text ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
              📤 {language === LANGUAGES.HE ? 'יצוא נתונים' : 'Export Data'}
            </span>
          </button>
          
          <button 
            className="action-button danger-button" 
            onClick={handleResetConfirmation}>
            <span className={`action-button-text ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
              🔄 {getText('resetGame', language)}
            </span>
          </button>
        </div>

        {/* Секция информации о приложении */}
        <div className="section">
          <h3 className={`section-title ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
            {language === LANGUAGES.HE ? 'מידע על האפליקציה' : 'App Information'}
          </h3>
          
          <div className="info-container">
            <p className={`info-text ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
              {language === LANGUAGES.HE ? 'גרסה:' : 'Version:'} 1.0.0
            </p>
            <p className={`info-text ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
              {language === LANGUAGES.HE 
                ? 'משחק ללימוד אנגלית לילדים'
                : 'English Learning Game for Kids'}
            </p>
            <p className={`info-text ${isRTL ? 'rtl-text' : 'ltr-text'}`}>
              {language === LANGUAGES.HE 
                ? 'נוצר עם ❤️ לילדים'
                : 'Made with ❤️ for children'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsScreen;
