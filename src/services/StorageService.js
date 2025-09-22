// Универсальный сервис для работы с хранилищем данных
class StorageService {
  constructor() {
    this.isWeb = typeof window !== 'undefined' && window.localStorage;
  }

  async setItem(key, value) {
    try {
      const stringValue = JSON.stringify(value);
      
      if (this.isWeb) {
        localStorage.setItem(key, stringValue);
      } else {
        const AsyncStorage = require('@react-native-async-storage/async-storage').default;
        await AsyncStorage.setItem(key, stringValue);
      }
      
      return true;
    } catch (error) {
      console.error('StorageService.setItem error:', error);
      return false;
    }
  }

  async getItem(key) {
    try {
      let value;
      
      if (this.isWeb) {
        value = localStorage.getItem(key);
      } else {
        const AsyncStorage = require('@react-native-async-storage/async-storage').default;
        value = await AsyncStorage.getItem(key);
      }
      
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error('StorageService.getItem error:', error);
      return null;
    }
  }

  async removeItem(key) {
    try {
      if (this.isWeb) {
        localStorage.removeItem(key);
      } else {
        const AsyncStorage = require('@react-native-async-storage/async-storage').default;
        await AsyncStorage.removeItem(key);
      }
      
      return true;
    } catch (error) {
      console.error('StorageService.removeItem error:', error);
      return false;
    }
  }

  async clear() {
    try {
      if (this.isWeb) {
        localStorage.clear();
      } else {
        const AsyncStorage = require('@react-native-async-storage/async-storage').default;
        await AsyncStorage.clear();
      }
      
      return true;
    } catch (error) {
      console.error('StorageService.clear error:', error);
      return false;
    }
  }

  // Специфичные методы для игры
  async saveGameProgress(progress) {
    const gameProgress = {
      ...progress,
      lastSaved: new Date().toISOString(),
      version: '1.0.0'
    };
    
    return await this.setItem('gameProgress', gameProgress);
  }

  async loadGameProgress() {
    const progress = await this.getItem('gameProgress');
    
    if (progress && progress.version === '1.0.0') {
      return progress;
    }
    
    return null;
  }

  async clearGameProgress() {
    return await this.removeItem('gameProgress');
  }

  async saveSettings(settings) {
    return await this.setItem('gameSettings', {
      ...settings,
      lastUpdated: new Date().toISOString()
    });
  }

  async loadSettings() {
    return await this.getItem('gameSettings');
  }

  async saveStatistics(stats) {
    const currentStats = await this.getItem('gameStatistics') || {};
    
    const updatedStats = {
      ...currentStats,
      ...stats,
      totalPlayTime: (currentStats.totalPlayTime || 0) + (stats.sessionTime || 0),
      gamesPlayed: (currentStats.gamesPlayed || 0) + (stats.gamesInSession || 0),
      lastUpdated: new Date().toISOString()
    };
    
    return await this.setItem('gameStatistics', updatedStats);
  }

  async loadStatistics() {
    return await this.getItem('gameStatistics');
  }

  // Методы для экспорта/импорта данных
  async exportAllData() {
    try {
      const [progress, settings, statistics] = await Promise.all([
        this.loadGameProgress(),
        this.loadSettings(),
        this.loadStatistics()
      ]);

      return {
        progress,
        settings,
        statistics,
        exportDate: new Date().toISOString(),
        version: '1.0.0'
      };
    } catch (error) {
      console.error('StorageService.exportAllData error:', error);
      return null;
    }
  }

  async importAllData(data) {
    try {
      if (!data || data.version !== '1.0.0') {
        return false;
      }

      const promises = [];
      
      if (data.progress) {
        promises.push(this.saveGameProgress(data.progress));
      }
      
      if (data.settings) {
        promises.push(this.saveSettings(data.settings));
      }
      
      if (data.statistics) {
        promises.push(this.saveStatistics(data.statistics));
      }

      const results = await Promise.all(promises);
      return results.every(result => result === true);
    } catch (error) {
      console.error('StorageService.importAllData error:', error);
      return false;
    }
  }
}

// Создаем единственный экземпляр сервиса
export const StorageService = new StorageService();

// Экспортируем класс для тестирования
export { StorageService as StorageServiceClass };
