import React from 'react';
import { StyleSheet, View, Text, ScrollView, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getEnvironmentConfig, validateEnvironment } from './src/config/environment';
import { getDeviceInfo, getApplicationInfo, isSecureEndpoint } from './src/utils/security';

export default function App() {
  const config = getEnvironmentConfig();
  const deviceInfo = getDeviceInfo();
  const appInfo = getApplicationInfo();
  const isValid = validateEnvironment();
  const isSecure = isSecureEndpoint(config.apiEndpoint);

  // Environment color mapping
  const getEnvironmentColor = () => {
    switch (config.env) {
      case 'dev':
        return '#4CAF50'; // Green
      case 'testqa':
        return '#FF9800'; // Orange
      case 'production':
        return '#2196F3'; // Blue
      default:
        return '#757575'; // Grey
    }
  };

  const InfoCard = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      {children}
    </View>
  );

  const InfoRow = ({ label, value, secure = false }: { label: string; value: string | number | undefined; secure?: boolean }) => (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}:</Text>
      <Text style={[styles.infoValue, secure && !isSecure && styles.warningText]}>
        {value || 'N/A'}
        {secure && !isSecure && ' ⚠️'}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar style="auto" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: getEnvironmentColor() }]}>
          <Text style={styles.headerTitle}>{config.appName}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{config.env.toUpperCase()}</Text>
          </View>
        </View>

        {/* Environment Configuration */}
        <InfoCard title="Environment Configuration">
          <InfoRow label="Environment" value={config.env} />
          <InfoRow label="API Endpoint" value={config.apiEndpoint} secure />
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Configuration Status:</Text>
            <Text style={[styles.statusValue, isValid ? styles.successText : styles.errorText]}>
              {isValid ? '✓ Valid' : '✗ Invalid'}
            </Text>
          </View>
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Endpoint Security:</Text>
            <Text style={[styles.statusValue, isSecure ? styles.successText : styles.errorText]}>
              {isSecure ? '✓ HTTPS' : '✗ Insecure'}
            </Text>
          </View>
        </InfoCard>

        {/* Version Information */}
        <InfoCard title="Version Information">
          <InfoRow label="Version Name" value={config.version} />
          <InfoRow label="Version Code" value={config.versionCode} />
          <InfoRow label="Build Number" value={config.buildNumber} />
          {appInfo.nativeApplicationVersion && (
            <InfoRow label="Native App Version" value={appInfo.nativeApplicationVersion} />
          )}
          {appInfo.nativeBuildVersion && (
            <InfoRow label="Native Build Version" value={appInfo.nativeBuildVersion} />
          )}
        </InfoCard>

        {/* Application Identifiers */}
        <InfoCard title="Application Identifiers">
          <InfoRow label="Bundle ID (iOS)" value={config.bundleIdentifier} />
          <InfoRow label="Package (Android)" value={config.package} />
          {appInfo.applicationId && (
            <InfoRow label="Application ID" value={appInfo.applicationId} />
          )}
        </InfoCard>

        {/* Device Information */}
        <InfoCard title="Device Information">
          <InfoRow label="Platform" value={deviceInfo.platform} />
          <InfoRow label="Platform Version" value={String(deviceInfo.platformVersion)} />
          <InfoRow label="Device Name" value={deviceInfo.deviceName || 'N/A'} />
          <InfoRow label="Device Type" value={deviceInfo.deviceType || 'N/A'} />
          <InfoRow label="Brand" value={deviceInfo.brand || 'N/A'} />
          <InfoRow label="Model" value={deviceInfo.modelName || 'N/A'} />
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Is Physical Device:</Text>
            <Text style={[styles.statusValue, deviceInfo.isDevice ? styles.successText : styles.warningText]}>
              {deviceInfo.isDevice ? '✓ Yes' : '⚠ Simulator/Emulator'}
            </Text>
          </View>
          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>Device Security:</Text>
            <Text style={[styles.statusValue, deviceInfo.isSecure ? styles.successText : styles.errorText]}>
              {deviceInfo.isSecure ? '✓ Secure' : '✗ Potentially Compromised'}
            </Text>
          </View>
        </InfoCard>

        {/* Security Notes */}
        <View style={styles.securityNote}>
          <Text style={styles.securityNoteTitle}>🔒 Security Notes</Text>
          <Text style={styles.securityNoteText}>
            • All API endpoints should use HTTPS{'\n'}
            • Never log sensitive information{'\n'}
            • Validate all environment configurations{'\n'}
            • Use secure storage for credentials{'\n'}
            • Implement certificate pinning in production
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 16,
  },
  header: {
    padding: 24,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  badge: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 12,
    letterSpacing: 1,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    paddingBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    flex: 1,
  },
  infoValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '400',
    flex: 2,
    textAlign: 'right',
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    marginTop: 4,
  },
  statusLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    flex: 1,
  },
  statusValue: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
  },
  successText: {
    color: '#4CAF50',
  },
  errorText: {
    color: '#F44336',
  },
  warningText: {
    color: '#FF9800',
  },
  securityNote: {
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  securityNoteTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1976D2',
    marginBottom: 8,
  },
  securityNoteText: {
    fontSize: 13,
    color: '#424242',
    lineHeight: 20,
  },
});

