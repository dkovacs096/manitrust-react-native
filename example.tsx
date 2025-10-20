/**
 * Example React Native App using ManiTrust SDK Bridge
 * 
 * This example demonstrates how to integrate the ManiTrust SDK
 * into a React Native application for contact management and
 * push notification features.
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  SafeAreaView,
  Platform,
  ScrollView,
} from 'react-native';
import ManiTrust, { ManiTrustConfig, ManiTrustError } from 'react-native-manitrust-sdk-bridge';

const ManiTrustExample = () => {
  // State management
  const [isConfigured, setIsConfigured] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [deviceToken, setDeviceToken] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  // Configuration for ManiTrust SDK
  const manitrustConfig: ManiTrustConfig = {
    url: 'https://manitrust.maniterm.com',
    projectID: '95950289-b5ba-47d9-8179-ef7974b5e49a',
    apiKey: '0ff8ba0e28e50f08d9bfe536437ceee1',
    automaticContactPermission: true,
    automaticPushPermission: true,
  };

  // Add log entry
  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [`[${timestamp}] ${message}`, ...prev.slice(0, 9)]);
  };

  // Initialize the SDK
  const initializeSDK = () => {
    try {
      ManiTrust.configureSDK(manitrustConfig);
      setIsConfigured(true);
      addLog('✅ ManiTrust SDK configured successfully');
    } catch (error) {
      if (error instanceof ManiTrustError) {
        addLog(`❌ Configuration failed: ${error.message}`);
        Alert.alert('Configuration Error', error.message);
      } else {
        addLog(`❌ Unknown error: ${error}`);
        Alert.alert('Error', 'Failed to configure ManiTrust SDK');
      }
    }
  };

  // Register device for push notifications
  const registerDevice = async () => {
    if (!isConfigured) {
      Alert.alert('Error', 'Please configure the SDK first');
      return;
    }

    if (!phoneNumber.trim()) {
      Alert.alert('Error', 'Please enter a phone number');
      return;
    }

    if (!deviceToken.trim()) {
      Alert.alert('Error', 'Please enter a device token');
      return;
    }

    setIsLoading(true);
    addLog('🔄 Registering device...');

    try {
      const response = await ManiTrust.registeredDevice(deviceToken, phoneNumber);
      addLog(`✅ Device registered: ${response.message}`);
      Alert.alert('Success', `Device registered successfully!\nStatus: ${response.statusCode}`);
    } catch (error) {
      if (error instanceof ManiTrustError) {
        addLog(`❌ Registration failed: ${error.message}`);
        Alert.alert('Registration Error', error.message);
      } else {
        addLog(`❌ Unknown error: ${error}`);
        Alert.alert('Error', 'Failed to register device');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Remove device from push notifications
  const removeDevice = async () => {
    if (!isConfigured) {
      Alert.alert('Error', 'Please configure the SDK first');
      return;
    }

    if (!phoneNumber.trim()) {
      Alert.alert('Error', 'Please enter a phone number');
      return;
    }

    if (!deviceToken.trim()) {
      Alert.alert('Error', 'Please enter a device token');
      return;
    }

    setIsLoading(true);
    addLog('🔄 Removing device...');

    try {
      const response = await ManiTrust.removeDevice(deviceToken, phoneNumber);
      addLog(`✅ Device removed: ${response.message}`);
      Alert.alert('Success', `Device removed successfully!\nStatus: ${response.statusCode}`);
    } catch (error) {
      if (error instanceof ManiTrustError) {
        addLog(`❌ Removal failed: ${error.message}`);
        Alert.alert('Removal Error', error.message);
      } else {
        addLog(`❌ Unknown error: ${error}`);
        Alert.alert('Error', 'Failed to remove device');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Setup contact from push notification data
  const setupContact = () => {
    if (!isConfigured) {
      Alert.alert('Error', 'Please configure the SDK first');
      return;
    }

    // Example contact data (typically from push notification)
    const contactData = {
      name: 'John',
      lastName: 'Doe',
      phone: phoneNumber || '+1234567890',
      imageUrl: 'https://example.com/avatar.jpg',
      mark: 'work',
      status: 'add' as const,
      createdAt: Date.now().toString(),
    };

    try {
      ManiTrust.setupContact(contactData);
      addLog('✅ Contact setup completed');
      Alert.alert('Success', 'Contact setup completed successfully');
    } catch (error) {
      if (error instanceof ManiTrustError) {
        addLog(`❌ Contact setup failed: ${error.message}`);
        Alert.alert('Contact Setup Error', error.message);
      } else {
        addLog(`❌ Unknown error: ${error}`);
        Alert.alert('Error', 'Failed to setup contact');
      }
    }
  };

  // Clear logs
  const clearLogs = () => {
    setLogs([]);
  };

  // Platform check
  if (Platform.OS !== 'ios') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centered}>
          <Text style={styles.warningText}>
            ManiTrust SDK is only available on iOS
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.title}>ManiTrust SDK Example</Text>
        
        {/* Configuration Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Configuration</Text>
          <TouchableOpacity
            style={[styles.button, isConfigured && styles.buttonSuccess]}
            onPress={initializeSDK}
            disabled={isConfigured}
          >
            <Text style={styles.buttonText}>
              {isConfigured ? '✅ Configured' : 'Configure SDK'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Input Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Device Information</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Enter phone number (e.g., +1234567890)"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            keyboardType="phone-pad"
            autoCapitalize="none"
          />
          
          <TextInput
            style={styles.input}
            placeholder="Enter device token"
            value={deviceToken}
            onChangeText={setDeviceToken}
            autoCapitalize="none"
            multiline
          />
        </View>

        {/* Actions Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Actions</Text>
          
          <TouchableOpacity
            style={[styles.button, styles.buttonPrimary]}
            onPress={registerDevice}
            disabled={!isConfigured || isLoading}
          >
            <Text style={styles.buttonText}>
              {isLoading ? '⏳ Processing...' : 'Register Device'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.button, styles.buttonSecondary]}
            onPress={removeDevice}
            disabled={!isConfigured || isLoading}
          >
            <Text style={styles.buttonText}>Remove Device</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.button, styles.buttonTertiary]}
            onPress={setupContact}
            disabled={!isConfigured}
          >
            <Text style={styles.buttonText}>Setup Contact</Text>
          </TouchableOpacity>
        </View>

        {/* Logs Section */}
        <View style={styles.section}>
          <View style={styles.logsHeader}>
            <Text style={styles.sectionTitle}>Activity Log</Text>
            <TouchableOpacity onPress={clearLogs}>
              <Text style={styles.clearButton}>Clear</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.logsContainer}>
            {logs.length === 0 ? (
              <Text style={styles.noLogsText}>No activity yet</Text>
            ) : (
              logs.map((log, index) => (
                <Text key={index} style={styles.logText}>
                  {log}
                </Text>
              ))
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
    color: '#333',
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  button: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    alignItems: 'center',
  },
  buttonSuccess: {
    backgroundColor: '#34C759',
  },
  buttonPrimary: {
    backgroundColor: '#007AFF',
  },
  buttonSecondary: {
    backgroundColor: '#FF3B30',
  },
  buttonTertiary: {
    backgroundColor: '#FF9500',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  logsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  clearButton: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '500',
  },
  logsContainer: {
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    padding: 12,
    maxHeight: 200,
  },
  noLogsText: {
    color: '#666',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  logText: {
    fontSize: 12,
    color: '#333',
    marginBottom: 4,
    fontFamily: 'monospace',
  },
  warningText: {
    fontSize: 18,
    color: '#FF3B30',
    textAlign: 'center',
    fontWeight: '600',
  },
});

export default ManiTrustExample;

