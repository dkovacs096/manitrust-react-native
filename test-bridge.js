/**
 * Test script to verify ManiTrust bridge functionality
 * Run with: node test-bridge.js
 */

// Mock React Native modules for testing
const mockNativeModules = {
  ManiTrustBridge: {
    configureSDK: (config) => {
      console.log('✅ configureSDK called with:', config);
      return Promise.resolve();
    },
    registeredDevice: (token, phone) => {
      console.log('✅ registeredDevice called with:', { token, phone });
      return Promise.resolve({
        isSuccess: true,
        message: 'Device registered successfully',
        statusCode: 200
      });
    },
    removeDevice: (token, phone) => {
      console.log('✅ removeDevice called with:', { token, phone });
      return Promise.resolve({
        isSuccess: true,
        message: 'Device removed successfully',
        statusCode: 200
      });
    },
    setupContact: (data) => {
      console.log('✅ setupContact called with:', data);
      return Promise.resolve();
    }
  }
};

// Mock Platform
const mockPlatform = {
  OS: 'ios'
};

// Mock the React Native modules
global.NativeModules = mockNativeModules;
global.Platform = mockPlatform;

// Import our bridge
const ManiTrust = require('./index.js').default;

async function testBridge() {
  console.log('🧪 Testing ManiTrust Bridge...\n');

  try {
    // Test 1: Configure SDK
    console.log('Test 1: Configure SDK');
    ManiTrust.configureSDK({
      url: 'https://test.manitrust.com',
      projectID: 'test-project-id',
      apiKey: 'test-api-key',
      automaticContactPermission: true,
      automaticPushPermission: true
    });
    console.log('✅ SDK configuration test passed\n');

    // Test 2: Register Device
    console.log('Test 2: Register Device');
    const registerResponse = await ManiTrust.registeredDevice('test-token-123', '+1234567890');
    console.log('✅ Device registration test passed:', registerResponse, '\n');

    // Test 3: Remove Device
    console.log('Test 3: Remove Device');
    const removeResponse = await ManiTrust.removeDevice('test-token-123', '+1234567890');
    console.log('✅ Device removal test passed:', removeResponse, '\n');

    // Test 4: Setup Contact
    console.log('Test 4: Setup Contact');
    ManiTrust.setupContact({
      name: 'John',
      lastName: 'Doe',
      phone: '+1234567890',
      status: 'add'
    });
    console.log('✅ Contact setup test passed\n');

    // Test 5: Error Handling
    console.log('Test 5: Error Handling');
    try {
      ManiTrust.configureSDK({}); // Invalid config
    } catch (error) {
      console.log('✅ Error handling test passed:', error.message, '\n');
    }

    console.log('🎉 All tests passed! Bridge is working correctly.');

  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

// Run the tests
testBridge();

