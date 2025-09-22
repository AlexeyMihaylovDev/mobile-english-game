# Инструкции по запуску игры

## Быстрый старт

1. **Установите зависимости:**
   ```bash
   npm install
   ```

2. **Для Android:**
   ```bash
   npx react-native run-android
   ```

3. **Для iOS (только на macOS):**
   ```bash
   npx react-native run-ios
   ```

## Подробная установка

### Предварительные требования

- **Node.js** версии 16 или выше
- **React Native CLI**: `npm install -g react-native-cli`
- **Java Development Kit (JDK)** версии 11 или выше
- **Android Studio** с Android SDK
- **Xcode** (только для iOS, только на macOS)

### Настройка Android

1. Установите Android Studio
2. Настройте Android SDK
3. Создайте виртуальное устройство или подключите физическое устройство
4. Включите режим разработчика и отладку по USB

### Настройка iOS (macOS)

1. Установите Xcode из App Store
2. Установите Xcode Command Line Tools: `xcode-select --install`
3. Установите CocoaPods: `sudo gem install cocoapods`
4. Перейдите в папку ios и установите зависимости: `cd ios && pod install`

## Структура проекта

```
mobile-english-game/
├── src/
│   ├── App.js                 # Основной компонент игры
│   ├── components/
│   │   └── GameComponents.js  # Переиспользуемые компоненты
│   ├── data/
│   │   └── gameData.js        # База данных слов
│   └── utils/
│       └── gameUtils.js       # Утилиты для игры
├── package.json               # Зависимости проекта
├── README.md                  # Документация
└── react-native.config.js     # Конфигурация React Native
```

## Возможные проблемы

### Android

- **Ошибка "SDK location not found"**: Установите переменную окружения `ANDROID_HOME`
- **Ошибка "adb not found"**: Добавьте путь к Android SDK в PATH
- **Ошибка сборки**: Очистите кэш: `npx react-native start --reset-cache`

### iOS

- **Ошибка "CocoaPods not found"**: Установите CocoaPods
- **Ошибка сборки**: Очистите папку ios: `cd ios && rm -rf Pods && pod install`

## Отладка

- **Логи Android**: `npx react-native log-android`
- **Логи iOS**: `npx react-native log-ios`
- **Метро сервер**: `npx react-native start`

## Сборка для продакшена

### Android

```bash
cd android
./gradlew assembleRelease
```

### iOS

1. Откройте проект в Xcode: `ios/mobile-english-game.xcworkspace`
2. Выберите схему сборки "Release"
3. Нажмите "Product" → "Archive"

## Дополнительные команды

- **Очистка кэша**: `npx react-native start --reset-cache`
- **Обновление зависимостей**: `npm update`
- **Проверка версий**: `npx react-native --version`

## Поддержка

Если у вас возникли проблемы:

1. Проверьте версии Node.js и React Native
2. Очистите кэш и переустановите зависимости
3. Убедитесь, что все предварительные требования установлены
4. Проверьте логи для диагностики ошибок
