# Mobile App Final Project

A comprehensive mobile application built with React Native featuring user authentication, data persistence, API integration, and push notifications.

## Features

- **User Authentication**: Secure signup and login functionality
- **Home Screen**: Display list of items fetched from external API
- **Detail View**: Detailed information for each item
- **Favorites**: Save and manage favorite items using local storage
- **Settings**: Customizable app settings and preferences
- **Notifications**: Push notification support
- **API Integration**: Real-time data fetching from external sources

## Project Structure

```
mobile-app-project/
├── src/
│   ├── screens/
│   │   ├── auth/
│   │   │   ├── SignupScreen.js
│   │   │   └── LoginScreen.js
│   │   ├── main/
│   │   │   ├── HomeScreen.js
│   │   │   ├── DetailScreen.js
│   │   │   └── FavoritesScreen.js
│   │   └── settings/
│   │       ├── SettingsMenu.js
│   │       ├── SettingsScreen.js
│   │       └── NotificationSettings.js
│   ├── services/
│   │   ├── api.js
│   │   └── storage.js
│   └── utils/
│       └── notifications.js
├── screenshots/
│   ├── figma-evidence1.png
│   ├── figma-evidence2.png
│   ├── signup_screen_evidence.png
│   ├── signup_error.png
│   ├── login_screen_evidence.png
│   ├── login_error.png
│   ├── home-screen-evidence.png
│   ├── evidence-detail-navigation.png
│   ├── evidence-detail-screen.png
│   ├── evidence-persistence.png
│   ├── evidence-integrateScreen-persistence.png
│   ├── evidence-api-ux.png
│   ├── evidence-menu-icon.jpg
│   ├── evidence-menu-items.jpg
│   ├── evidence-settings-screen.png
│   ├── evidence-notification-configure.png
│   └── evidence-notification-alert.png
├── user_stories.md
├── App.js
├── package.json
└── README.md
```

## Technologies Used

- **React Native**: Mobile app framework
- **React Navigation**: Navigation between screens
- **AsyncStorage**: Local data persistence
- **Expo Notifications**: Push notification support
- **JSONPlaceholder API**: External data source

## Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/mobile-app-final-project.git
```

2. Install dependencies:
```bash
cd mobile-app-final-project
npm install
```

3. Install pods for iOS (if running on iOS):
```bash
cd ios
pod install
cd ..
```

4. Start the development server:
```bash
npm start
# or
npx react-native run-android
npx react-native run-ios
```

## Key Features Implementation

### Authentication
- Signup with username, email, and password validation
- Login with email and password
- Error handling for existing users and invalid credentials

### Data Management
- Fetch posts from JSONPlaceholder API
- Local storage for favorites using AsyncStorage
- Real-time data synchronization

### Navigation
- Stack navigation for authentication flow
- Tab navigation for main app screens
- Settings menu accessible from header

### Notifications
- Permission handling
- Test notification functionality
- Configurable notification settings

## API Integration

The app integrates with JSONPlaceholder API to fetch sample posts:
```javascript
https://jsonplaceholder.typicode.com/posts
```

## Testing Credentials

For testing the login functionality:
- Email: `test@email.com`
- Password: `password123`

## Screenshots

All required screenshots are available in the `/screenshots` directory.

## User Stories

Complete user stories are documented in `user_stories.md`

## License

This project is created for educational purposes as part of a mobile development course.

## Author

[Your Name]

## Acknowledgments

- React Native community
- JSONPlaceholder for providing free fake API
- Course instructors and peers