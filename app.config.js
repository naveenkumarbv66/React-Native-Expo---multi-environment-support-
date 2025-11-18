const IS_DEV = process.env.ENV === 'dev';
const IS_TESTQA = process.env.ENV === 'testqa';
const IS_PRODUCTION = process.env.ENV === 'production';

// Default to dev if no environment is specified
const currentEnv = process.env.ENV || 'dev';

// Environment configurations
const envConfig = {
  dev: {
    name: 'BaseRN Dev',
    bundleIdentifier: 'com.basern.dev',
    package: 'com.basern.dev',
    apiEndpoint: 'https://api-dev.example.com',
    version: '1.0.0',
    versionCode: 1,
    buildNumber: '1',
  },
  testqa: {
    name: 'BaseRN TestQA',
    bundleIdentifier: 'com.basern.testqa',
    package: 'com.basern.testqa',
    apiEndpoint: 'https://api-testqa.example.com',
    version: '1.0.0',
    versionCode: 2,
    buildNumber: '2',
  },
  production: {
    name: 'BaseRN',
    bundleIdentifier: 'com.basern',
    package: 'com.basern',
    apiEndpoint: 'https://api.example.com',
    version: '1.0.0',
    versionCode: 3,
    buildNumber: '3',
  },
};

const config = envConfig[currentEnv];

export default {
  expo: {
    name: config.name,
    slug: 'basern',
    version: config.version,
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'light',
    splash: {
      image: './assets/splash.png',
      resizeMode: 'contain',
      backgroundColor: '#ffffff',
    },
    assetBundlePatterns: ['**/*'],
    ios: {
      supportsTablet: true,
      bundleIdentifier: config.bundleIdentifier,
      buildNumber: config.buildNumber,
      infoPlist: {
        NSAppTransportSecurity: {
          NSAllowsArbitraryLoads: false,
          NSExceptionDomains: {
            [config.apiEndpoint.replace('https://', '').split('/')[0]]: {
              NSExceptionAllowsInsecureHTTPLoads: false,
              NSIncludesSubdomains: true,
              NSExceptionRequiresForwardSecrecy: true,
            },
          },
        },
        ITSAppUsesNonExemptEncryption: false,
      },
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#ffffff',
      },
      package: config.package,
      versionCode: config.versionCode,
      permissions: [
        'INTERNET',
        'ACCESS_NETWORK_STATE',
      ],
    },
    web: {
      favicon: './assets/favicon.png',
    },
    extra: {
      env: currentEnv,
      apiEndpoint: config.apiEndpoint,
      eas: {
        projectId: 'your-project-id-here',
      },
    },
  },
};

