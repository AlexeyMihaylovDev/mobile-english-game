import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { getText, LANGUAGES, getTextDirection } from '../i18n/translations';
import { getGameProgress, LEVEL_ORDER } from '../data/gameData';

const { width } = Dimensions.get('window');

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
    <View style={[styles.container, isRTL && styles.rtlContainer]}>
      {/* Заголовок */}
      <View style={styles.header}>
        <Text style={[styles.title, isRTL && styles.rtlText]}>
          {getText('appTitle', language)}
        </Text>
        <Text style={[styles.subtitle, isRTL && styles.rtlText]}>
          {getText('subtitle', language)}
        </Text>
        <Text style={[styles.description, isRTL && styles.rtlText]}>
          {getText('description', language)}
        </Text>
      </View>

      {/* Статистика прогресса */}
      <View style={styles.progressSection}>
        <Text style={[styles.progressTitle, isRTL && styles.rtlText]}>
          {language === LANGUAGES.HE ? 'ההתקדמות שלך' : 'Your Progress'}
        </Text>
        
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{score}</Text>
            <Text style={[styles.statLabel, isRTL && styles.rtlText]}>
              {getText('score', language)}
            </Text>
          </View>
          
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{completedLevels.length}</Text>
            <Text style={[styles.statLabel, isRTL && styles.rtlText]}>
              {language === LANGUAGES.HE ? 'שלבים הושלמו' : 'Levels Completed'}
            </Text>
          </View>
          
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{progress.percentage}%</Text>
            <Text style={[styles.statLabel, isRTL && styles.rtlText]}>
              {language === LANGUAGES.HE ? 'השלמה' : 'Complete'}
            </Text>
          </View>
        </View>

        {/* Прогресс-бар */}
        <View style={styles.progressBarContainer}>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill, 
                { width: `${progress.percentage}%` }
              ]} 
            />
          </View>
          <Text style={[styles.progressText, isRTL && styles.rtlText]}>
            {progress.completed} / {progress.total} {language === LANGUAGES.HE ? 'שלבים' : 'levels'}
          </Text>
        </View>
      </View>

      {/* Кнопки действий */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity 
          style={styles.primaryButton} 
          onPress={onStartGame}
          activeOpacity={0.8}>
          <Text style={[styles.primaryButtonText, isRTL && styles.rtlText]}>
            {getText('startGame', language)}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.secondaryButton} 
          onPress={onOpenSettings}
          activeOpacity={0.8}>
          <Text style={[styles.secondaryButtonText, isRTL && styles.rtlText]}>
            {getText('settings', language)}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Переключатель языка */}
      <View style={styles.languageSection}>
        <TouchableOpacity 
          style={styles.languageButton} 
          onPress={handleLanguageSwitch}
          activeOpacity={0.8}>
          <Text style={styles.languageButtonText}>
            {language === LANGUAGES.HE ? 'English' : 'עברית'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Информация о следующем уровне */}
      {progress.percentage < 100 && (
        <View style={styles.nextLevelInfo}>
          <Text style={[styles.nextLevelText, isRTL && styles.rtlText]}>
            {language === LANGUAGES.HE 
              ? 'השלב הבא מחכה לך!' 
              : 'Next level awaits you!'}
          </Text>
        </View>
      )}

      {/* Сообщение о завершении */}
      {progress.percentage === 100 && (
        <View style={styles.completionMessage}>
          <Text style={[styles.completionText, isRTL && styles.rtlText]}>
            🎉 {language === LANGUAGES.HE 
              ? 'כל הכבוד! השלמת את כל השלבים!' 
              : 'Congratulations! You completed all levels!'}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
  },
  rtlContainer: {
    direction: 'rtl',
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
    marginBottom: 5,
    opacity: 0.9,
  },
  description: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    opacity: 0.8,
  },
  rtlText: {
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  progressSection: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 20,
    marginVertical: 20,
  },
  progressTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 15,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  statLabel: {
    fontSize: 12,
    color: 'white',
    opacity: 0.8,
    marginTop: 5,
  },
  progressBarContainer: {
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: 'white',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: 'white',
    opacity: 0.8,
  },
  buttonsContainer: {
    width: '100%',
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: 'white',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 15,
    width: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B6B',
    textAlign: 'center',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: 'white',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 20,
    width: '70%',
  },
  secondaryButtonText: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
  },
  languageSection: {
    alignItems: 'center',
    marginTop: 20,
  },
  languageButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 15,
  },
  languageButtonText: {
    fontSize: 14,
    color: 'white',
    fontWeight: 'bold',
  },
  nextLevelInfo: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 15,
    marginTop: 10,
  },
  nextLevelText: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  completionMessage: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 15,
    marginTop: 10,
  },
  completionText: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default MainMenuScreen;
