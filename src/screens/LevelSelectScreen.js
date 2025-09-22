import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { getText, LANGUAGES } from '../i18n/translations';
import { gameData, isLevelAvailable, LEVEL_ORDER } from '../data/gameData';
import { GAME_MODES } from '../store/gameStore';

const { width } = Dimensions.get('window');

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
      <View key={levelId} style={styles.levelCard}>
        {/* Заголовок уровня */}
        <View style={styles.levelHeader}>
          <Text style={[styles.levelNumber, isRTL && styles.rtlText]}>
            {language === LANGUAGES.HE ? `שלב ${index + 1}` : `Level ${index + 1}`}
          </Text>
          <View style={styles.levelStatus}>
            {isCompleted && <Text style={styles.statusIcon}>✅</Text>}
            {isLocked && <Text style={styles.statusIcon}>🔒</Text>}
            {isAvailable && !isCompleted && <Text style={styles.statusIcon}>⭐</Text>}
          </View>
        </View>

        {/* Информация об уровне */}
        <Text style={[styles.levelTitle, isRTL && styles.rtlText]}>
          {levelName}
        </Text>
        
        <Text style={[styles.levelInfo, isRTL && styles.rtlText]}>
          {itemCount} {levelType}
        </Text>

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
                  dot <= level.difficulty && styles.difficultyDotActive
                ]} 
              />
            ))}
          </View>
        </View>

        {/* Кнопки действий */}
        <View style={styles.levelActions}>
          {!isLocked && (
            <>
              <TouchableOpacity
                style={[styles.actionButton, styles.learnButton]}
                onPress={() => onStartLevel(levelId, GAME_MODES.LEARNING)}
                activeOpacity={0.8}>
                <Text style={[styles.actionButtonText, isRTL && styles.rtlText]}>
                  📚 {getText('learningMode', language)}
                </Text>
              </TouchableOpacity>

              {(isCompleted || level.type === 'words') && (
                <TouchableOpacity
                  style={[styles.actionButton, styles.testButton]}
                  onPress={() => onStartLevel(
                    levelId, 
                    level.type === 'sentences' ? GAME_MODES.SENTENCE_TESTING : GAME_MODES.TESTING
                  )}
                  activeOpacity={0.8}>
                  <Text style={[styles.actionButtonText, isRTL && styles.rtlText]}>
                    🎯 {getText('testingMode', language)}
                  </Text>
                </TouchableOpacity>
              )}
            </>
          )}

          {isLocked && (
            <View style={styles.lockedInfo}>
              <Text style={[styles.lockedText, isRTL && styles.rtlText]}>
                {language === LANGUAGES.HE 
                  ? 'השלם את השלבים הקודמים כדי לפתוח'
                  : 'Complete previous levels to unlock'}
              </Text>
            </View>
          )}
        </View>

        {/* Предварительные требования */}
        {level.prerequisite && level.prerequisite.length > 0 && (
          <View style={styles.prerequisiteContainer}>
            <Text style={[styles.prerequisiteLabel, isRTL && styles.rtlText]}>
              {language === LANGUAGES.HE ? 'דרוש:' : 'Requires:'}
            </Text>
            <View style={styles.prerequisiteList}>
              {level.prerequisite.map(prereqId => {
                const prereqLevel = gameData[prereqId];
                const prereqName = prereqLevel?.name[language] || prereqLevel?.name.en;
                const isPrereqCompleted = completedLevels.includes(prereqId);
                
                return (
                  <Text 
                    key={prereqId}
                    style={[
                      styles.prerequisiteItem,
                      isRTL && styles.rtlText,
                      isPrereqCompleted && styles.prerequisiteCompleted
                    ]}>
                    {isPrereqCompleted ? '✅' : '⏳'} {prereqName}
                  </Text>
                );
              })}
            </View>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={[styles.container, isRTL && styles.rtlContainer]}>
      {/* Заголовок */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>
            {isRTL ? '◀' : '▶'}
          </Text>
        </TouchableOpacity>
        
        <Text style={[styles.title, isRTL && styles.rtlText]}>
          {language === LANGUAGES.HE ? 'בחר שלב' : 'Select Level'}
        </Text>
        
        <View style={styles.spacer} />
      </View>

      {/* Инструкция */}
      <View style={styles.instructionContainer}>
        <Text style={[styles.instructionText, isRTL && styles.rtlText]}>
          {language === LANGUAGES.HE 
            ? 'תחילה למד מילים, אחר כך עבור למבחן'
            : 'First learn words, then take the test'}
        </Text>
      </View>

      {/* Список уровней */}
      <ScrollView 
        style={styles.levelsList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.levelsContainer}>
        {LEVEL_ORDER.map((levelId, index) => renderLevelCard(levelId, index))}
      </ScrollView>

      {/* Информация о прогрессе */}
      <View style={styles.progressInfo}>
        <Text style={[styles.progressText, isRTL && styles.rtlText]}>
          {language === LANGUAGES.HE 
            ? `הושלמו ${completedLevels.length} מתוך ${LEVEL_ORDER.length} שלבים`
            : `Completed ${completedLevels.length} of ${LEVEL_ORDER.length} levels`}
        </Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 20,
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  spacer: {
    width: 40,
  },
  rtlText: {
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  instructionContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
  },
  instructionText: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    fontWeight: '500',
  },
  levelsList: {
    flex: 1,
  },
  levelsContainer: {
    paddingBottom: 20,
  },
  levelCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  levelNumber: {
    fontSize: 14,
    color: 'white',
    opacity: 0.8,
    fontWeight: 'bold',
  },
  levelStatus: {
    flexDirection: 'row',
  },
  statusIcon: {
    fontSize: 20,
  },
  levelTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  levelInfo: {
    fontSize: 14,
    color: 'white',
    opacity: 0.8,
    marginBottom: 15,
  },
  difficultyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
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
  levelActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 15,
    marginHorizontal: 5,
  },
  learnButton: {
    backgroundColor: 'rgba(76, 175, 80, 0.8)',
  },
  testButton: {
    backgroundColor: 'rgba(255, 152, 0, 0.8)',
  },
  actionButtonText: {
    fontSize: 14,
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  lockedInfo: {
    flex: 1,
    alignItems: 'center',
    padding: 15,
  },
  lockedText: {
    fontSize: 14,
    color: 'white',
    opacity: 0.7,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  prerequisiteContainer: {
    marginTop: 10,
    padding: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 10,
  },
  prerequisiteLabel: {
    fontSize: 12,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  prerequisiteList: {
    flexDirection: 'column',
  },
  prerequisiteItem: {
    fontSize: 12,
    color: 'white',
    opacity: 0.8,
    marginBottom: 2,
  },
  prerequisiteCompleted: {
    opacity: 1,
    fontWeight: 'bold',
  },
  progressInfo: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 15,
    borderRadius: 15,
    marginTop: 10,
  },
  progressText: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});

export default LevelSelectScreen;
