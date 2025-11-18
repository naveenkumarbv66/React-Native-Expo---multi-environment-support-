# Quick Setup Guide

## Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- For iOS: Xcode and CocoaPods
- For Android: Android Studio and Android SDK

## Initial Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Add App Assets**
   - Add your app icon as `assets/icon.png` (1024x1024px)
   - Add your splash screen as `assets/splash.png`
   - Add Android adaptive icon as `assets/adaptive-icon.png` (1024x1024px)
   - See `assets/README.md` for more details

3. **Update Configuration**
   - Edit `app.config.js` to update API endpoints for each environment
   - Update bundle identifiers and package names if needed
   - Update version numbers as required

4. **Update EAS Project ID** (if using EAS Build)
   - Edit `app.config.js` and replace `'your-project-id-here'` with your actual EAS project ID
   - Or remove the `eas.projectId` if not using EAS Build

## Running the App

### Development Environment
```bash
# Start Metro bundler
npm start

# Run on Android (dev)
npm run dev:android

# Run on iOS (dev)
npm run dev:ios
```

### TestQA Environment
```bash
npm run testqa:android
npm run testqa:ios
```

### Production Environment
```bash
npm run prod:android
npm run prod:ios
```

## Environment Variables

The app uses the `ENV` environment variable to determine which configuration to use:
- `ENV=dev` - Development environment
- `ENV=testqa` - TestQA environment  
- `ENV=production` - Production environment

If `ENV` is not set, it defaults to `dev`.

## Building for Production

### Using EAS Build (Recommended)

1. Install EAS CLI:
   ```bash
   npm install -g eas-cli
   ```

2. Login to your Expo account:
   ```bash
   eas login
   ```

3. Configure your project:
   ```bash
   eas build:configure
   ```

4. Build for specific environment:
   ```bash
   npm run build:dev:android
   npm run build:dev:ios
   npm run build:testqa:android
   npm run build:testqa:ios
   npm run build:prod:android
   npm run build:prod:ios
   ```

## Testing the Default Screen

The app includes a default screen (`App.tsx`) that displays:
- Current environment (dev/testqa/production)
- API endpoint with security validation
- Version information (name, code, build number)
- Application identifiers (bundle ID, package name)
- Device information
- Security status

This screen helps verify that:
- The correct environment is loaded
- Version numbers are correct
- API endpoints are secure (HTTPS)
- Device information is accessible

## Troubleshooting

### Issue: "Cannot find module 'expo-constants'"
**Solution**: Run `npm install` to ensure all dependencies are installed.

### Issue: Assets not found
**Solution**: Add the required image files to the `assets/` directory. See `assets/README.md` for details.

### Issue: Wrong environment loaded
**Solution**: Make sure you're setting the `ENV` variable correctly. Check your npm scripts or set it manually:
```bash
ENV=dev expo start
```

### Issue: Build fails with version code error
**Solution**: Ensure version codes are unique and incrementing. In `app.config.js`, each environment should have a different `versionCode`.

## Next Steps

1. Replace placeholder API endpoints with your actual endpoints
2. Add your app icons and splash screens
3. Customize the default screen or create your app screens
4. Implement your app's features
5. Set up proper error handling and logging
6. Configure certificate pinning for production
7. Set up CI/CD pipelines for automated builds

