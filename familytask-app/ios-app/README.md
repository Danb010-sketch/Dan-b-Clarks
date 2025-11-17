# FamilyTask iOS App

Native iOS application built with Swift and SwiftUI.

## Features

- Task management with gamification
- Daily routine builder
- Family leaderboard and challenges
- XP and badge system
- Screen time reduction features
- Family engagement tools

## Requirements

- iOS 15.0+
- Xcode 14.0+
- Swift 5.7+

## Setup

1. Open `FamilyTask.xcodeproj` in Xcode
2. Select your development team in Signing & Capabilities
3. Build and run the project

## Project Structure

```
ios-app/
├── FamilyTask/
│   ├── FamilyTaskApp.swift      # App entry point
│   ├── ContentView.swift         # Root view
│   ├── Views/                    # SwiftUI views
│   ├── Models/                   # Data models
│   ├── Services/                  # Business logic and API services
│   └── Resources/                # Assets and resources
```

## Architecture

- **MVVM Pattern**: Views, ViewModels, and Models
- **SwiftUI**: Modern declarative UI framework
- **Combine**: Reactive programming for data flow
- **URLSession**: Network requests (to be implemented)

## API Integration

Update the `apiBaseURL` in service files to connect to your backend API.

## App Store Deployment

1. Configure App Store Connect
2. Set up certificates and provisioning profiles
3. Archive and upload to App Store Connect
4. Submit for review

## License

Proprietary - All Rights Reserved

