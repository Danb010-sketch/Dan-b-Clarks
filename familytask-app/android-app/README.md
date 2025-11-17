# FamilyTask Android App

Native Android application built with Kotlin and Jetpack Compose.

## Features

- Task management with gamification
- Daily routine builder
- Family leaderboard and challenges
- XP and badge system
- Screen time reduction features
- Family engagement tools

## Requirements

- Android Studio Hedgehog (2023.1.1) or later
- Android SDK 24+ (Android 7.0+)
- Kotlin 1.9.0+

## Setup

1. Open the project in Android Studio
2. Sync Gradle files
3. Run the app on an emulator or physical device

## Project Structure

```
android-app/
├── app/
│   ├── src/main/
│   │   ├── java/com/familytask/
│   │   │   ├── MainActivity.kt
│   │   │   ├── ui/
│   │   │   │   ├── screens/        # Screen composables
│   │   │   │   ├── navigation/     # Navigation setup
│   │   │   │   └── theme/          # Theme and styling
│   │   │   └── data/
│   │   │       └── model/          # Data models
│   │   └── res/                    # Resources
│   └── build.gradle.kts
└── build.gradle.kts
```

## Architecture

- **MVVM Pattern**: ViewModels, Views, and Models
- **Jetpack Compose**: Modern declarative UI framework
- **Navigation Compose**: Type-safe navigation
- **Retrofit**: Network requests (to be implemented)
- **Coroutines**: Asynchronous programming

## API Integration

Update API endpoints in service files to connect to your backend API.

## Google Play Deployment

1. Create app in Google Play Console
2. Generate signed APK/AAB
3. Upload to Play Console
4. Complete store listing
5. Submit for review

## License

Proprietary - All Rights Reserved

