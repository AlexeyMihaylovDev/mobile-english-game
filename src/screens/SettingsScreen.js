import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Switch,
} from 'react-native';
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
    Alert.alert(
      language === LANGUAGES.HE ? 'איפוס המשחק' : 'Reset Game',
      language === LANGUAGES.HE 
        ? 'האם אתה בטוח שברצונך לאפס את כל ההתקדמות? פעולה זו לא ניתנת לביטול.'
        : 'Are you sure you want to reset all progress? This action cannot be undone.',
      [
        {
          text: language === LANGUAGES.HE ? 'ביטול' : 'Cancel',
          style: 'cancel'
        },
        {
          text: language === LANGUAGES.HE ? 'איפוס' : 'Reset',
          style: 'destructive',
          onPress: onResetGame
        }
      ]
    );
  };

  const handleExportData = async () => {
    try {
      const data = await StorageService.exportAllData();
      if (data) {
        Alert.alert(
          language === LANGUAGES.HE ? 'יצוא נתונים' : 'Export Data',
          language === LANGUAGES.HE 
            ? 'הנתונים יוצאו בהצלחה. ניתן לשתף או לשמור אותם.'
            : 'Data exported successfully. You can share or save it.',
          [{ text: 'OK' }]
        );
        // כאן יכול להיות קוד לשיתוף או שמירה של הנתונים
      }
    } catch (error) {
      Alert.alert(
        language === LANGUAGES.HE ? 'שגיאה' : 'Error',
        language === LANGUAGES.HE 
          ? 'שגיאה ביצוא הנתונים'
          : 'Error exporting data'
      );
    }
  };

  const renderSettingItem = (title, description, value, onToggle, type = 'switch') => {
    return (
      <View style={styles.settingItem}>
        <View style={styles.settingInfo}>
          <Text style={[styles.settingTitle, isRTL && styles.rtlText]}>
            {title}
          </Text>
          {description && (
            <Text style={[styles.settingDescription, isRTL && styles.rtlText]}>
              {description}
            </Text>
          )}
        </View>
        
        {type === 'switch' && (
          <Switch
            value={value}
            onValueChange={onToggle}
            trackColor={{ false: 'rgba(255,255,255,0.3)', true: 'rgba(76,175,80,0.8)' }}
            thumbColor={value ? 'white' : 'rgba(255,255,255,0.8)'}
          />
        )}
        
        {type === 'button' && (
          <TouchableOpacity style={styles.settingButton} onPress={onToggle}>
            <Text style={styles.settingButtonText}>{value}</Text>
          </TouchableOpacity>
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
          {getText('settings', language)}
        </Text>
        
        <View style={styles.spacer} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Секция языка */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>
            {language === LANGUAGES.HE ? 'שפה' : 'Language'}
          </Text>
          
          <View style={styles.languageButtons}>
            <TouchableOpacity
              style={[
                styles.languageButton,
                language === LANGUAGES.HE && styles.languageButtonActive
              ]}
              onPress={() => onLanguageChange(LANGUAGES.HE)}>
              <Text style={styles.languageButtonText}>עברית</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.languageButton,
                language === LANGUAGES.EN && styles.languageButtonActive
              ]}
              onPress={() => onLanguageChange(LANGUAGES.EN)}>
              <Text style={styles.languageButtonText}>English</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Секция звука и вибрации */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>
            {language === LANGUAGES.HE ? 'הגדרות משחק' : 'Game Settings'}
          </Text>
          
          {renderSettingItem(
            getText('sound', language),
            language === LANGUAGES.HE ? 'הפעל/כבה צלילים' : 'Enable/disable sounds',
            settings.soundEnabled,
            handleSoundToggle
          )}
          
          {renderSettingItem(
            getText('vibration', language),
            language === LANGUAGES.HE ? 'הפעל/כבה רטט' : 'Enable/disable vibration',
            settings.vibrationEnabled,
            handleVibrationToggle
          )}
        </View>

        {/* Секция статистики */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>
            {language === LANGUAGES.HE ? 'סטטיסטיקות' : 'Statistics'}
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
                {language === LANGUAGES.HE ? 'שלבים' : 'Levels'}
              </Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {Math.round((completedLevels.length / 4) * 100)}%
              </Text>
              <Text style={[styles.statLabel, isRTL && styles.rtlText]}>
                {language === LANGUAGES.HE ? 'השלמה' : 'Complete'}
              </Text>
            </View>
          </View>
        </View>

        {/* Секция управления данными */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>
            {language === LANGUAGES.HE ? 'ניהול נתונים' : 'Data Management'}
          </Text>
          
          <TouchableOpacity style={styles.actionButton} onPress={handleExportData}>
            <Text style={[styles.actionButtonText, isRTL && styles.rtlText]}>
              📤 {language === LANGUAGES.HE ? 'יצוא נתונים' : 'Export Data'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionButton, styles.dangerButton]} 
            onPress={handleResetConfirmation}>
            <Text style={[styles.actionButtonText, isRTL && styles.rtlText]}>
              🔄 {getText('resetGame', language)}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Секция информации о приложении */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isRTL && styles.rtlText]}>
            {language === LANGUAGES.HE ? 'מידע על האפליקציה' : 'App Information'}
          </Text>
          
          <View style={styles.infoContainer}>
            <Text style={[styles.infoText, isRTL && styles.rtlText]}>
              {language === LANGUAGES.HE ? 'גרסה:' : 'Version:'} 1.0.0
            </Text>
            <Text style={[styles.infoText, isRTL && styles.rtlText]}>
              {language === LANGUAGES.HE 
                ? 'משחק ללימוד אנגלית לילדים'
                : 'English Learning Game for Kids'}
            </Text>
            <Text style={[styles.infoText, isRTL && styles.rtlText]}>
              {language === LANGUAGES.HE 
                ? 'נוצר עם ❤️ לילדים'
                : 'Made with ❤️ for children'}
            </Text>
          </View>
        </View>
      </ScrollView>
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
  content: {
    flex: 1,
  },
  section: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 15,
  },
  languageButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  languageButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  languageButtonActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderColor: 'white',
  },
  languageButtonText: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  settingInfo: {
    flex: 1,
    marginRight: 15,
  },
  settingTitle: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 14,
    color: 'white',
    opacity: 0.7,
  },
  settingButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  settingButtonText: {
    fontSize: 14,
    color: 'white',
    fontWeight: 'bold',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 20,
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
  actionButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 15,
    marginBottom: 10,
  },
  dangerButton: {
    backgroundColor: 'rgba(244, 67, 54, 0.3)',
  },
  actionButtonText: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  infoContainer: {
    alignItems: 'center',
  },
  infoText: {
    fontSize: 14,
    color: 'white',
    opacity: 0.8,
    marginBottom: 5,
    textAlign: 'center',
  },
});

export default SettingsScreen;
