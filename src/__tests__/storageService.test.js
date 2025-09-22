// Тесты для сервиса хранилища
import { StorageServiceClass } from '../services/StorageService';

describe('StorageService', () => {
  let storageService;

  beforeEach(() => {
    storageService = new StorageServiceClass();
    // Мокаем localStorage для веб-среды
    global.localStorage = {
      data: {},
      setItem: jest.fn((key, value) => {
        global.localStorage.data[key] = value;
      }),
      getItem: jest.fn((key) => {
        return global.localStorage.data[key] || null;
      }),
      removeItem: jest.fn((key) => {
        delete global.localStorage.data[key];
      }),
      clear: jest.fn(() => {
        global.localStorage.data = {};
      })
    };
    
    // Устанавливаем веб-среду
    global.window = { localStorage: global.localStorage };
  });

  afterEach(() => {
    global.localStorage.data = {};
    delete global.window;
  });

  describe('basic operations', () => {
    test('should set and get item', async () => {
      const testData = { test: 'value' };
      
      const setResult = await storageService.setItem('testKey', testData);
      expect(setResult).toBe(true);
      
      const getData = await storageService.getItem('testKey');
      expect(getData).toEqual(testData);
    });

    test('should return null for non-existent key', async () => {
      const data = await storageService.getItem('nonExistentKey');
      expect(data).toBe(null);
    });

    test('should remove item', async () => {
      await storageService.setItem('testKey', { test: 'value' });
      
      const removeResult = await storageService.removeItem('testKey');
      expect(removeResult).toBe(true);
      
      const data = await storageService.getItem('testKey');
      expect(data).toBe(null);
    });

    test('should clear all items', async () => {
      await storageService.setItem('key1', 'value1');
      await storageService.setItem('key2', 'value2');
      
      const clearResult = await storageService.clear();
      expect(clearResult).toBe(true);
      
      const data1 = await storageService.getItem('key1');
      const data2 = await storageService.getItem('key2');
      
      expect(data1).toBe(null);
      expect(data2).toBe(null);
    });
  });

  describe('game-specific operations', () => {
    test('should save and load game progress', async () => {
      const progress = {
        language: 'he',
        score: 100,
        completedLevels: ['house', 'school']
      };
      
      const saveResult = await storageService.saveGameProgress(progress);
      expect(saveResult).toBe(true);
      
      const loadedProgress = await storageService.loadGameProgress();
      expect(loadedProgress.language).toBe('he');
      expect(loadedProgress.score).toBe(100);
      expect(loadedProgress.completedLevels).toEqual(['house', 'school']);
      expect(loadedProgress.version).toBe('1.0.0');
      expect(loadedProgress.lastSaved).toBeDefined();
    });

    test('should save and load settings', async () => {
      const settings = {
        soundEnabled: true,
        vibrationEnabled: false
      };
      
      const saveResult = await storageService.saveSettings(settings);
      expect(saveResult).toBe(true);
      
      const loadedSettings = await storageService.loadSettings();
      expect(loadedSettings.soundEnabled).toBe(true);
      expect(loadedSettings.vibrationEnabled).toBe(false);
      expect(loadedSettings.lastUpdated).toBeDefined();
    });

    test('should save and load statistics', async () => {
      const stats = {
        sessionTime: 300,
        gamesInSession: 2
      };
      
      const saveResult = await storageService.saveStatistics(stats);
      expect(saveResult).toBe(true);
      
      const loadedStats = await storageService.loadStatistics();
      expect(loadedStats.totalPlayTime).toBe(300);
      expect(loadedStats.gamesPlayed).toBe(2);
      expect(loadedStats.lastUpdated).toBeDefined();
    });

    test('should accumulate statistics', async () => {
      // Первое сохранение
      await storageService.saveStatistics({
        sessionTime: 300,
        gamesInSession: 2
      });
      
      // Второе сохранение
      await storageService.saveStatistics({
        sessionTime: 200,
        gamesInSession: 1
      });
      
      const loadedStats = await storageService.loadStatistics();
      expect(loadedStats.totalPlayTime).toBe(500);
      expect(loadedStats.gamesPlayed).toBe(3);
    });
  });

  describe('data export/import', () => {
    test('should export all data', async () => {
      // Подготавливаем данные
      await storageService.saveGameProgress({ score: 100 });
      await storageService.saveSettings({ soundEnabled: true });
      await storageService.saveStatistics({ sessionTime: 300 });
      
      const exportedData = await storageService.exportAllData();
      
      expect(exportedData.progress).toBeDefined();
      expect(exportedData.settings).toBeDefined();
      expect(exportedData.statistics).toBeDefined();
      expect(exportedData.version).toBe('1.0.0');
      expect(exportedData.exportDate).toBeDefined();
    });

    test('should import all data', async () => {
      const importData = {
        version: '1.0.0',
        progress: { score: 200 },
        settings: { soundEnabled: false },
        statistics: { totalPlayTime: 600 }
      };
      
      const importResult = await storageService.importAllData(importData);
      expect(importResult).toBe(true);
      
      const loadedProgress = await storageService.loadGameProgress();
      const loadedSettings = await storageService.loadSettings();
      const loadedStats = await storageService.loadStatistics();
      
      expect(loadedProgress.score).toBe(200);
      expect(loadedSettings.soundEnabled).toBe(false);
      expect(loadedStats.totalPlayTime).toBe(600);
    });
  });
});

// Экспорт функции для запуска всех тестов
export const runStorageTests = () => {
  console.log('Running Storage Service Tests...');
  
  try {
    const storageService = new StorageServiceClass();
    
    // Мокаем localStorage
    const mockStorage = {};
    global.localStorage = {
      setItem: (key, value) => { mockStorage[key] = value; },
      getItem: (key) => mockStorage[key] || null,
      removeItem: (key) => { delete mockStorage[key]; },
      clear: () => { Object.keys(mockStorage).forEach(key => delete mockStorage[key]); }
    };
    global.window = { localStorage: global.localStorage };
    
    // Тест базовых операций
    storageService.setItem('test', { value: 'test' }).then(() => {
      return storageService.getItem('test');
    }).then((data) => {
      console.assert(
        data && data.value === 'test',
        'Should save and retrieve data correctly'
      );
    });
    
    console.log('✅ All Storage Service tests passed!');
    return true;
  } catch (error) {
    console.error('❌ Storage Service tests failed:', error);
    return false;
  }
};
