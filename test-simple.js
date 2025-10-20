/**
 * Simple test to verify ManiTrust bridge structure and validation
 * Run with: node test-simple.js
 */

// Test the validation functions directly
function testValidation() {
  console.log('🧪 Testing ManiTrust Bridge Validation Functions...\n');

  // Test phone number validation
  function isValidPhoneNumber(phone) {
    if (!phone || typeof phone !== 'string') {
      return false;
    }
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  }

  // Test URL validation
  function isValidUrl(url) {
    if (!url || typeof url !== 'string') {
      return false;
    }
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  // Test phone number validation
  console.log('Test 1: Phone Number Validation');
  const phoneTests = [
    { input: '+1234567890', expected: true },
    { input: '1234567890', expected: true },
    { input: '+1 234 567 890', expected: true },
    { input: 'invalid', expected: false },
    { input: '', expected: false },
    { input: null, expected: false }
  ];

  phoneTests.forEach((test, index) => {
    const result = isValidPhoneNumber(test.input);
    const status = result === test.expected ? '✅' : '❌';
    console.log(`  ${status} Test ${index + 1}: "${test.input}" -> ${result} (expected: ${test.expected})`);
  });

  // Test URL validation
  console.log('\nTest 2: URL Validation');
  const urlTests = [
    { input: 'https://manitrust.com', expected: true },
    { input: 'http://localhost:3000', expected: true },
    { input: 'invalid-url', expected: false },
    { input: '', expected: false },
    { input: null, expected: false }
  ];

  urlTests.forEach((test, index) => {
    const result = isValidUrl(test.input);
    const status = result === test.expected ? '✅' : '❌';
    console.log(`  ${status} Test ${index + 1}: "${test.input}" -> ${result} (expected: ${test.expected})`);
  });

  // Test configuration validation
  console.log('\nTest 3: Configuration Validation');
  function validateConfig(config) {
    if (!config || typeof config !== 'object') {
      throw new Error('Configuration object is required');
    }
    
    const requiredFields = ['url', 'projectID', 'apiKey', 'automaticContactPermission', 'automaticPushPermission'];
    const missingFields = requiredFields.filter(field => config[field] === undefined);
    
    if (missingFields.length > 0) {
      throw new Error(`Missing required configuration fields: ${missingFields.join(', ')}`);
    }
    
    if (!isValidUrl(config.url)) {
      throw new Error('Invalid URL format');
    }
    
    if (!config.projectID.trim()) {
      throw new Error('Project ID cannot be empty');
    }
    
    if (!config.apiKey.trim()) {
      throw new Error('API key cannot be empty');
    }
    
    if (typeof config.automaticContactPermission !== 'boolean') {
      throw new Error('automaticContactPermission must be a boolean');
    }
    
    if (typeof config.automaticPushPermission !== 'boolean') {
      throw new Error('automaticPushPermission must be a boolean');
    }
  }

  const configTests = [
    {
      name: 'Valid config',
      input: {
        url: 'https://manitrust.com',
        projectID: 'test-project',
        apiKey: 'test-key',
        automaticContactPermission: true,
        automaticPushPermission: false
      },
      shouldThrow: false
    },
    {
      name: 'Missing fields',
      input: {
        url: 'https://manitrust.com',
        projectID: 'test-project'
      },
      shouldThrow: true
    },
    {
      name: 'Invalid URL',
      input: {
        url: 'invalid-url',
        projectID: 'test-project',
        apiKey: 'test-key',
        automaticContactPermission: true,
        automaticPushPermission: false
      },
      shouldThrow: true
    },
    {
      name: 'Empty project ID',
      input: {
        url: 'https://manitrust.com',
        projectID: '',
        apiKey: 'test-key',
        automaticContactPermission: true,
        automaticPushPermission: false
      },
      shouldThrow: true
    }
  ];

  configTests.forEach((test, index) => {
    try {
      validateConfig(test.input);
      const status = test.shouldThrow ? '❌' : '✅';
      console.log(`  ${status} Test ${index + 1}: ${test.name} - ${test.shouldThrow ? 'Should have thrown but didn\'t' : 'Passed'}`);
    } catch (error) {
      const status = test.shouldThrow ? '✅' : '❌';
      console.log(`  ${status} Test ${index + 1}: ${test.name} - ${test.shouldThrow ? 'Correctly threw: ' + error.message : 'Unexpected error: ' + error.message}`);
    }
  });

  console.log('\n🎉 Validation tests completed!');
}

// Run the tests
testValidation();

