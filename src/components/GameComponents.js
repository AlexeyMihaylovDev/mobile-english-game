import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';

// Компонент для отображения статистики
export const StatsComponent = ({score, streak, level, totalWords}) => {
  return (
    <View style={styles.statsContainer}>
      <View style={styles.statItem}>
        <Text style={styles.statValue}>{score}</Text>
        <Text style={styles.statLabel}>Очки</Text>
      </View>
      <View style={styles.statItem}>
        <Text style={styles.statValue}>{streak}</Text>
        <Text style={styles.statLabel}>Серия</Text>
      </View>
      <View style={styles.statItem}>
        <Text style={styles.statValue}>{level}</Text>
        <Text style={styles.statLabel}>Уровень</Text>
      </View>
      <View style={styles.statItem}>
        <Text style={styles.statValue}>{totalWords}</Text>
        <Text style={styles.statLabel}>Слова</Text>
      </View>
    </View>
  );
};

// Компонент для кнопки
export const GameButton = ({title, onPress, style, textStyle}) => {
  return (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={[styles.buttonText, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

// Компонент для прогресс-бара
export const ProgressBar = ({progress, total, style}) => {
  const percentage = (progress / total) * 100;
  
  return (
    <View style={[styles.progressBarContainer, style]}>
      <View style={styles.progressBar}>
        <View 
          style={[
            styles.progressFill, 
            {width: `${percentage}%`}
          ]} 
        />
      </View>
      <Text style={styles.progressText}>
        {progress} / {total}
      </Text>
    </View>
  );
};

// Компонент для отображения слова
export const WordCard = ({word, showTranslation, style}) => {
  return (
    <View style={[styles.wordCard, style]}>
      <Text style={styles.wordEmoji}>{word.image}</Text>
      <Text style={styles.wordEnglish}>{word.english}</Text>
      {showTranslation && (
        <Text style={styles.wordRussian}>{word.russian}</Text>
      )}
    </View>
  );
};

// Компонент для уровня сложности
export const DifficultyIndicator = ({difficulty, style}) => {
  const getDifficultyColor = (level) => {
    switch (level) {
      case 1: return '#4CAF50'; // Зеленый - легко
      case 2: return '#FF9800'; // Оранжевый - средне
      case 3: return '#F44336'; // Красный - сложно
      case 4: return '#9C27B0'; // Фиолетовый - очень сложно
      default: return '#4CAF50';
    }
  };

  const getDifficultyText = (level) => {
    switch (level) {
      case 1: return 'Легко';
      case 2: return 'Средне';
      case 3: return 'Сложно';
      case 4: return 'Очень сложно';
      default: return 'Легко';
    }
  };

  return (
    <View style={[styles.difficultyContainer, style]}>
      <View 
        style={[
          styles.difficultyDot, 
          {backgroundColor: getDifficultyColor(difficulty)}
        ]} 
      />
      <Text style={styles.difficultyText}>
        {getDifficultyText(difficulty)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 15,
    marginVertical: 10,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  statLabel: {
    fontSize: 12,
    color: 'white',
    opacity: 0.8,
    marginTop: 2,
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  progressBarContainer: {
    alignItems: 'center',
    marginVertical: 10,
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 5,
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
  wordCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  wordEmoji: {
    fontSize: 80,
    marginBottom: 15,
  },
  wordEnglish: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
    textAlign: 'center',
  },
  wordRussian: {
    fontSize: 20,
    color: 'white',
    opacity: 0.9,
    textAlign: 'center',
  },
  difficultyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  difficultyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 5,
  },
  difficultyText: {
    fontSize: 12,
    color: 'white',
    fontWeight: 'bold',
  },
});
