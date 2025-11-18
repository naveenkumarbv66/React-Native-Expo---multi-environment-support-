import { Platform } from 'react-native';
import * as Device from 'expo-device';
import * as Application from 'expo-application';

/**
 * Security utilities for the application
 */

// Check if device is rooted/jailbroken (basic check)
export const isDeviceSecure = (): boolean => {
  if (Platform.OS === 'android') {
    // Basic check - in production, use more sophisticated methods
    return Device.isDevice;
  } else if (Platform.OS === 'ios') {
    // Basic check - in production, use more sophisticated methods
    return Device.isDevice;
  }
  return true;
};

// Get device information securely
export const getDeviceInfo = () => {
  return {
    platform: Platform.OS,
    platformVersion: Platform.Version,
    deviceName: Device.deviceName,
    deviceType: Device.deviceType,
    brand: Device.brand,
    modelName: Device.modelName,
    isDevice: Device.isDevice,
    isSecure: isDeviceSecure(),
  };
};

// Get application information securely
export const getApplicationInfo = () => {
  return {
    applicationId: Application.applicationId,
    nativeApplicationVersion: Application.nativeApplicationVersion,
    nativeBuildVersion: Application.nativeBuildVersion,
  };
};

// Validate API endpoint security
export const isSecureEndpoint = (endpoint: string): boolean => {
  return endpoint.startsWith('https://');
};

// Sanitize data before logging (prevent sensitive data leaks)
export const sanitizeForLogging = (data: any): any => {
  if (typeof data !== 'object' || data === null) {
    return data;
  }

  const sensitiveKeys = ['password', 'token', 'apiKey', 'secret', 'authorization'];
  const sanitized = { ...data };

  for (const key in sanitized) {
    if (sensitiveKeys.some(sensitiveKey => key.toLowerCase().includes(sensitiveKey))) {
      sanitized[key] = '***REDACTED***';
    } else if (typeof sanitized[key] === 'object') {
      sanitized[key] = sanitizeForLogging(sanitized[key]);
    }
  }

  return sanitized;
};

