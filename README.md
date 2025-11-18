# BaseRN - React Native Expo Project

A React Native Expo project with multi-environment support (dev, testqa, production) featuring different API endpoints, app names, and version configurations for iOS and Android.

## Features

- ✅ Multiple environment configurations (dev, testqa, production)
- ✅ Environment-specific API endpoints
- ✅ Environment-specific app names and bundle identifiers
- ✅ Version name and code management for iOS and Android
- ✅ Default screen displaying environment information
- ✅ Security best practices implementation

## Project Structure

```
BaseRN/
├── App.tsx                 # Main application component
├── app.config.js          # Expo configuration with environment support
├── eas.json               # EAS Build configuration
├── package.json           # Dependencies and scripts
├── src/
│   ├── config/
│   │   └── environment.ts # Environment configuration utilities
│   └── utils/
│       └── security.ts    # Security utilities
└── assets/                # App icons and splash screens
```

## Environment Configuration

### Development (dev)
- **App Name**: BaseRN Dev
- **Bundle ID (iOS)**: com.basern.dev
- **Package (Android)**: com.basern.dev
- **API Endpoint**: https://api-dev.example.com
- **Version**: 1.0.0
- **Version Code**: 1
- **Build Number**: 1

### TestQA (testqa)
- **App Name**: BaseRN TestQA
- **Bundle ID (iOS)**: com.basern.testqa
- **Package (Android)**: com.basern.testqa
- **API Endpoint**: https://api-testqa.example.com
- **Version**: 1.0.0
- **Version Code**: 2
- **Build Number**: 2

### Production
- **App Name**: BaseRN
- **Bundle ID (iOS)**: com.basern
- **Package (Android)**: com.basern
- **API Endpoint**: https://api.example.com
- **Version**: 1.0.0
- **Version Code**: 3
- **Build Number**: 3

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install Expo CLI globally (if not already installed):
```bash
npm install -g expo-cli
```

## Usage

### Development

Start the development server:
```bash
npm start
```

Run on specific platform with environment:
```bash
# Development
npm run dev:android
npm run dev:ios

# TestQA
npm run testqa:android
npm run testqa:ios

# Production
npm run prod:android
npm run prod:ios
```

### Building

Build for different environments using EAS Build:

```bash
# Development builds
npm run build:dev:android
npm run build:dev:ios

# TestQA builds
npm run build:testqa:android
npm run build:testqa:ios

# Production builds
npm run build:prod:android
npm run build:prod:ios
```

## Environment Variables

The environment is controlled by the `ENV` environment variable:
- `ENV=dev` - Development environment
- `ENV=testqa` - TestQA environment
- `ENV=production` - Production environment

## Security Features

- ✅ HTTPS endpoint validation
- ✅ Secure device information retrieval
- ✅ Data sanitization for logging
- ✅ App Transport Security configuration for iOS
- ✅ Secure storage recommendations
- ✅ Certificate pinning recommendations

## Customization

### Update API Endpoints

Edit `app.config.js` and update the `apiEndpoint` values in the `envConfig` object for each environment.

### Update Version Information

Edit `app.config.js` and update the version, versionCode, and buildNumber in the `envConfig` object for each environment.

### Update App Names and Identifiers

Edit `app.config.js` and update the name, bundleIdentifier, and package in the `envConfig` object for each environment.

## Notes

- Make sure to update the API endpoints in `app.config.js` with your actual endpoints
- Update the EAS project ID in `app.config.js` if using EAS Build
- Add your app icons and splash screens to the `assets/` directory
- For production, implement certificate pinning and additional security measures

## License

MIT

