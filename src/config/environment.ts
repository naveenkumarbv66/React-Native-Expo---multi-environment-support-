import Constants from 'expo-constants';

export type Environment = 'dev' | 'testqa' | 'production';

export interface EnvironmentConfig {
  env: Environment;
  apiEndpoint: string;
  appName: string;
  version: string;
  versionCode: number;
  buildNumber: string;
  bundleIdentifier: string;
  package: string;
}

// Get environment from expo constants
const getEnvironment = (): Environment => {
  const env = Constants.expoConfig?.extra?.env || 'dev';
  return env as Environment;
};

// Get environment configuration
export const getEnvironmentConfig = (): EnvironmentConfig => {
  const env = getEnvironment();
  const config = Constants.expoConfig?.extra;

  return {
    env,
    apiEndpoint: config?.apiEndpoint || 'https://api-dev.example.com',
    appName: Constants.expoConfig?.name || 'BaseRN',
    version: Constants.expoConfig?.version || '1.0.0',
    versionCode: Constants.expoConfig?.android?.versionCode || 1,
    buildNumber: Constants.expoConfig?.ios?.buildNumber || '1',
    bundleIdentifier: Constants.expoConfig?.ios?.bundleIdentifier || 'com.basern.dev',
    package: Constants.expoConfig?.android?.package || 'com.basern.dev',
  };
};

// Validate environment configuration
export const validateEnvironment = (): boolean => {
  const config = getEnvironmentConfig();
  
  if (!config.apiEndpoint) {
    console.error('API endpoint is not configured');
    return false;
  }

  if (!config.env || !['dev', 'testqa', 'production'].includes(config.env)) {
    console.error('Invalid environment:', config.env);
    return false;
  }

  return true;
};

