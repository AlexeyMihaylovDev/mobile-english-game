import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Animated,
  Vibration,
} from 'react-native';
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
  const [fadeAnim] = useState(new Animated.Value(1));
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
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const playFeedback = (isCorrect) => {
    if (settings.vibrationEnabled) {
      if (isCorrect) {
        Vibration.vibrate(100);
      } else {
        Vibration.vibrate([0, 200, 100, 200]);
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
      
      Alert.alert(
        getText('tryAgain', language),
        randomMessage,
        [{ text: 'OK', onPress: () => dispatch(gameActions.setShowTranslation(false)) }]
      );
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

    Alert.alert(
      getText('congratulations', language),
      `${getText('levelCompleted', language)} "${levelName}"!\n\n${language === LANGUAGES.HE ? 'בונוס' : 'Bonus'}: +${bonusPoints} ${getText('score', language)}`,
      [
        {
          text: language === LANGUAGES.HE ? 'המשך' : 'Continue',
          onPress: onGameComplete
        }
      ]
    );
  };

  const showHint = () => {
    const currentItem = getCurrentItem();
    if (!currentItem) return;

    const hintMessage = `${getText('hintText', language)} "${currentItem.english[0].toUpperCase()}" ${getText('andMeans', language)} "${currentItem.hebrew}"`;
    
    Alert.alert(
      getText('hint', language),
      hintMessage,
      [{ 
        text: language === LANGUAGES.HE ? 'הבנתי' : 'Got it', 
        onPress: () => dispatch(gameActions.setShowTranslation(true)) 
      }]
    );
  };

  const toggleTranslation = () => {
    gameLogic.toggleTranslation();
  };

  if (!currentLevel || currentItems.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={[styles.loadingText, isRTL && styles.rtlText]}>
          {language === LANGUAGES.HE ? 'טוען...' : 'Loading...'}
        </Text>
      </View>
    );
  }

  const currentItem = getCurrentItem();
  const levelData = gameData[currentLevel];
  const levelName = levelData?.name[language] || levelData?.name.en;
  const isLearningMode = gameMode === GAME_MODES.LEARNING || gameMode === GAME_MODES.SENTENCE_LEARNING;
  const isSentenceMode = gameMode === GAME_MODES.SENTENCE_LEARNING || gameMode === GAME_MODES.SENTENCE_TESTING;

  return (
    <View style={[styles.container, isRTL && styles.rtlContainer]}>
      {/* Заголовок */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>
            {isRTL ? '◀' : '▶'}
          </Text>
        </TouchableOpacity>
        
        <View style={styles.headerInfo}>
          <Text style={[styles.levelText, isRTL && styles.rtlText]}>
            {levelName}
          </Text>
          <Text style={[styles.modeText, isRTL && styles.rtlText]}>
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
          </Text>
        </View>
        
        <View style={styles.scoreContainer}>
          <Text style={[styles.scoreText, isRTL && styles.rtlText]}>
            {getText('score', language)}: {score}
          </Text>
          <Text style={[styles.streakText, isRTL && styles.rtlText]}>
            {getText('streak', language)}: {streak}
          </Text>
        </View>
      </View>

      {/* Карточка слова/предложения */}
      <Animated.View style={[styles.itemContainer, { opacity: fadeAnim }]}>
        <View style={styles.itemCard}>
          <Text style={styles.itemEmoji}>{currentItem.image}</Text>
          
          <Text style={[styles.itemEnglish, isRTL && styles.rtlText]}>
            {currentItem.english}
          </Text>
          
          {showTranslation && (
            <Text style={[styles.itemHebrew, isRTL && styles.rtlText]}>
              {currentItem.hebrew}
            </Text>
          )}
        </View>

        {/* Индикатор сложности */}
        <View style={styles.difficultyContainer}>
          <Text style={[styles.difficultyLabel, isRTL && styles.rtlText]}>
            {language === LANGUAGES.HE ? 'רמת קושי:' : 'Difficulty:'}
          </Text>
          <View style={styles.difficultyDots}>
            {[1, 2, 3].map(dot => (
              <View 
                key={dot}
                style={[
                  styles.difficultyDot,
                  dot <= currentItem.difficulty && styles.difficultyDotActive
                ]} 
              />
            ))}
          </View>
        </View>
      </Animated.View>

      {/* Элементы управления */}
      <View style={styles.controlsContainer}>
        {isLearningMode ? (
          // Режим изучения
          <View style={styles.learningControls}>
            <TouchableOpacity
              style={styles.translationButton}
              onPress={toggleTranslation}
              activeOpacity={0.8}>
              <Text style={[styles.translationButtonText, isRTL && styles.rtlText]}>
                {showTranslation ? getText('hideTranslation', language) : getText('showTranslation', language)}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.nextButton}
              onPress={nextItem}
              activeOpacity={0.8}>
              <Text style={[styles.nextButtonText, isRTL && styles.rtlText]}>
                {language === LANGUAGES.HE ? 'הבא ◀' : 'Next ▶'}
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          // Режим тестирования
          <View style={styles.testingControls}>
            <TouchableOpacity
              style={[styles.answerButton, styles.knowButton]}
              onPress={() => handleAnswer(true)}
              activeOpacity={0.8}>
              <Text style={[styles.answerButtonText, isRTL && styles.rtlText]}>
                {getText('know', language)}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.answerButton, styles.dontKnowButton]}
              onPress={() => handleAnswer(false)}
              activeOpacity={0.8}>
              <Text style={[styles.answerButtonText, isRTL && styles.rtlText]}>
                {getText('dontKnow', language)}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Кнопка подсказки */}
        <TouchableOpacity
          style={styles.hintButton}
          onPress={showHint}
          activeOpacity={0.8}>
          <Text style={[styles.hintButtonText, isRTL && styles.rtlText]}>
            {getText('hint', language)}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Прогресс */}
      <View style={styles.progressContainer}>
        <Text style={[styles.progressText, isRTL && styles.rtlText]}>
          {currentItemIndex + 1} / {currentItems.length}
        </Text>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${((currentItemIndex + 1) / currentItems.length) * 100}%` }
            ]} 
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  rtlContainer: {
    direction: 'rtl',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: 'white',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    fontSize: 20,
    color: 'white',
    fontWeight: 'bold',
  },
  headerInfo: {
    flex: 1,
    alignItems: 'center',
  },
  levelText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  modeText: {
    fontSize: 14,
    color: 'white',
    opacity: 0.8,
  },
  scoreContainer: {
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 14,
    color: 'white',
    fontWeight: 'bold',
  },
  streakText: {
    fontSize: 12,
    color: 'white',
    opacity: 0.8,
  },
  rtlText: {
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  itemContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  itemCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    padding: 40,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 20,
    minHeight: 200,
    justifyContent: 'center',
  },
  itemEmoji: {
    fontSize: 80,
    marginBottom: 20,
  },
  itemEnglish: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
    textAlign: 'center',
  },
  itemHebrew: {
    fontSize: 28,
    color: 'white',
    opacity: 0.9,
    textAlign: 'center',
    fontWeight: '500',
  },
  difficultyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  difficultyLabel: {
    fontSize: 14,
    color: 'white',
    marginRight: 10,
  },
  difficultyDots: {
    flexDirection: 'row',
  },
  difficultyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginRight: 4,
  },
  difficultyDotActive: {
    backgroundColor: 'white',
  },
  controlsContainer: {
    marginBottom: 20,
  },
  learningControls: {
    alignItems: 'center',
  },
  translationButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 15,
  },
  translationButtonText: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  nextButton: {
    backgroundColor: 'rgba(76, 175, 80, 0.8)',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
  },
  nextButtonText: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  testingControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
  },
  answerButton: {
    flex: 0.4,
    paddingVertical: 15,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  knowButton: {
    backgroundColor: '#4CAF50',
  },
  dontKnowButton: {
    backgroundColor: '#F44336',
  },
  answerButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  hintButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    alignSelf: 'center',
  },
  hintButtonText: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
  },
  progressContainer: {
    alignItems: 'center',
  },
  progressText: {
    fontSize: 16,
    color: 'white',
    opacity: 0.8,
    marginBottom: 10,
  },
  progressBar: {
    width: '80%',
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: 'white',
    borderRadius: 4,
  },
});

export default GameScreen;
