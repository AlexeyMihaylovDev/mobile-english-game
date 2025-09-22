# 🎮 מובילים אנגלית! - English Learning Game

## 🎯 תיאור הפרויקט / Project Description

### עברית
משחק נייד ללימוד אנגלית לילדים עם תמיכה מלאה בעברית. המשחק כולל מערכת שלבים מתקדמת, למידת מילים ומשפטים, ומערכת בחינות.

### English
A mobile English learning game for children with full Hebrew support. The game includes an advanced level system, word and sentence learning, and testing system.

## 🚀 תכונות עיקריות / Main Features

### ✅ מה השתנה / What Changed

1. **🌍 תמיכה מלאה בעברית** - כל הממשק בעברית עם RTL
2. **📚 זרימת למידה נכונה** - תחילה למידה, אחר כך בחינות
3. **🏠 מילים על הבית והספר** - תכנים מותאמים לילדים
4. **📝 למידת משפטים** - אחרי למידת המילים
5. **🏗️ ארכיטקטורה נכונה** - קוד מודולרי וניתן להרחבה
6. **🧪 בדיקות מקיפות** - וידוא שהכל עובד

### 🎮 רכיבי המשחק / Game Components

#### שלבים / Levels
1. **🏠 בית (House)** - מילים בסיסיות על הבית
2. **🏫 בית ספר (School)** - מילים על בית הספר
3. **📝 משפטים על הבית** - משפטים עם המילים שנלמדו
4. **📝 משפטים על בית הספר** - משפטים עם מילי בית הספר

#### מצבי משחק / Game Modes
- **📚 למידה** - לימוד רגוע ללא לחץ
- **🎯 בחינה** - בדיקת הידע עם ניקוד

## 🏗️ ארכיטקטורה / Architecture

```
src/
├── App.js                    # רכיב ראשי / Main component
├── i18n/
│   └── translations.js       # מערכת תרגומים / Translation system
├── data/
│   └── gameData.js          # נתוני המשחק / Game data
├── store/
│   └── gameStore.js         # ניהול מצב / State management
├── services/
│   └── StorageService.js    # שירות אחסון / Storage service
├── screens/
│   ├── MainMenuScreen.js    # מסך ראשי / Main menu
│   ├── LevelSelectScreen.js # בחירת שלב / Level selection
│   ├── GameScreen.js        # מסך המשחק / Game screen
│   └── SettingsScreen.js    # הגדרות / Settings
└── __tests__/
    ├── gameStore.test.js    # בדיקות מצב / State tests
    ├── gameData.test.js     # בדיקות נתונים / Data tests
    ├── i18n.test.js         # בדיקות תרגום / Translation tests
    ├── storageService.test.js # בדיקות אחסון / Storage tests
    └── index.js             # בדיקות כלליות / Main tests
```

## 🚀 התקנה והפעלה / Installation & Running

### דרישות מקדימות / Prerequisites
- Node.js 16+
- React Native CLI
- Android Studio (עבור Android)
- Xcode (עבור iOS, רק macOS)

### התקנה / Installation
```bash
# התקנת חבילות / Install dependencies
npm install

# הפעלה על Android / Run on Android
npx react-native run-android

# הפעלה על iOS / Run on iOS (macOS only)
npx react-native run-ios
```

### בדיקת הפונקציונליות / Testing Functionality
```bash
# בדיקות מהירות / Quick tests
node -e "require('./src/__tests__/index.js').runQuickTests()"

# בדיקות מקיפות / Comprehensive tests
node -e "require('./src/__tests__/index.js').runAllTests()"

# בדיקות משחק / Gameplay tests
node -e "require('./src/__tests__/index.js').runGameplayTests()"
```

## 🎮 איך לשחק / How to Play

### למידה / Learning Mode
1. **בחר שלב** - התחל עם "בית" או "בית ספר"
2. **צפה במילה** - ראה את האמוג'י והמילה באנגלית
3. **לחץ "הצג תרגום"** - כשאתה מוכן לראות את התרגום
4. **עבור למילה הבאה** - כשסיימת ללמוד

### בחינה / Testing Mode
1. **בחר "בחינה"** - אחרי שלמדת את המילים
2. **צפה במילה** - ראה את האמוג'י והמילה באנגלית
3. **ענה בכנות** - "יודע!" או "לא יודע"
4. **קבל נקודות** - על תשובות נכונות
5. **בנה רצפים** - לבונוסים נוספים

## 📊 מערכת הניקוד / Scoring System

- **10+ נקודות** על כל מילה נכונה
- **בונוס רצף** - +2 נקודות על כל מילה ברצף
- **מכפיל קושי** - x1.0 עד x2.0 לפי הקושי
- **בונוס השלמת שלב** - +5 נקודות לכל מילה ברצף

## 🔧 הגדרות / Settings

### שפות / Languages
- **עברית** - ממשק מלא בעברית עם RTL
- **אנגלית** - ממשק באנגלית

### הגדרות משחק / Game Settings
- **קול** - הפעל/כבה צלילים
- **רטט** - הפעל/כבה רטט

## 🧪 בדיקות / Testing

המערכת כוללת בדיקות מקיפות:

### בדיקות מהירות / Quick Tests
```javascript
// בדיקת מבנה הנתונים
console.assert(gameData.house && gameData.school);

// בדיקת תרגומים
console.assert(getText('appTitle', 'he') !== getText('appTitle', 'en'));

// בדיקת ניהול מצב
console.assert(gameReducer(state, action).score === expectedScore);
```

### בדיקות זרימת משחק / Gameplay Tests
- התחלת משחק
- מערכת ניקוד
- השלמת שלבים
- התקדמות בין שלבים
- פתיחת שלבי משפטים

## 📱 תמיכה בפלטפורמות / Platform Support

### Android
- גרסה מינימלית: API 21 (Android 5.0)
- גרסה מומלצת: API 28+ (Android 9.0+)

### iOS
- גרסה מינימלית: iOS 11.0
- גרסה מומלצת: iOS 14.0+

### Web (לבדיקות)
- כל דפדפן מודרני
- תמיכה מלאה בכל התכונות

## 🔄 שדרוגים עתידיים / Future Upgrades

הארכיטקטורה המודולרית מאפשרת הוספה קלה של:

- **שלבים חדשים** - הוסף ב-`gameData.js`
- **שפות נוספות** - הוסף ב-`translations.js`
- **מצבי משחק חדשים** - הוסף ב-`gameStore.js`
- **תכונות חדשות** - הוסף מסכים חדשים

## 🤝 תרומה לפרויקט / Contributing

לשיפורים והוספות:

1. **הוסף נתונים** - ערוך `src/data/gameData.js`
2. **הוסף תרגומים** - ערוך `src/i18n/translations.js`
3. **הוסף תכונות** - צור רכיבים חדשים
4. **בדוק שינויים** - הרץ `runAllTests()`

## 📄 רישיון / License

פרויקט חינוכי לילדים - שימוש חופשי למטרות חינוכיות

---

## 🎉 סיכום / Summary

**הושלמו כל הדרישות:**
- ✅ **עברית מלאה** - ממשק, תרגומים, RTL
- ✅ **זרימת למידה** - למידה ← בחינות
- ✅ **מילים ומשפטים** - בית, ספר, משפטים
- ✅ **ארכיטקטורה נכונה** - מודולרי, ניתן להרחבה
- ✅ **בדיקות מקיפות** - כל הפונקציות נבדקו

**המשחק מוכן לשימוש! 🚀**
