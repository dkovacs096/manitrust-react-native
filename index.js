import { NativeModules, Platform } from 'react-native';

const { ManiTrustBridge } = NativeModules;

if (!ManiTrustBridge) {
  throw new Error('ManiTrustBridge native module is not available. Make sure the native dependencies are properly linked.');
}

/**
 * Custom error class for ManiTrust SDK errors
 */
class ManiTrustError extends Error {
  constructor(message, code, details = null) {
    super(message);
    this.name = 'ManiTrustError';
    this.code = code;
    this.details = details;
  }
}

/**
 * Validates phone number format
 * @param {string} phone - Phone number to validate
 * @returns {boolean} - Whether the phone number is valid
 */
const isValidPhoneNumber = (phone) => {
  if (!phone || typeof phone !== 'string') {
    return false;
  }
  
  // Basic phone number validation - can be enhanced based on requirements
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

/**
 * Validates URL format
 * @param {string} url - URL to validate
 * @returns {boolean} - Whether the URL is valid
 */
const isValidUrl = (url) => {
  if (!url || typeof url !== 'string') {
    return false;
  }
  
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Validates configuration object
 * @param {Object} config - Configuration object to validate
 * @throws {ManiTrustError} - Throws error if validation fails
 */
const validateConfig = (config) => {
  if (!config || typeof config !== 'object') {
    throw new ManiTrustError('Configuration object is required', 'INVALID_CONFIG');
  }
  
  const requiredFields = ['url', 'projectID', 'apiKey', 'automaticContactPermission', 'automaticPushPermission'];
  const missingFields = requiredFields.filter(field => config[field] === undefined);
  
  if (missingFields.length > 0) {
    throw new ManiTrustError(
      `Missing required configuration fields: ${missingFields.join(', ')}`,
      'MISSING_FIELDS',
      { missingFields }
    );
  }
  
  // Validate URL format
  if (!isValidUrl(config.url)) {
    throw new ManiTrustError('Invalid URL format', 'INVALID_URL', { url: config.url });
  }
  
  // Validate projectID and apiKey are not empty
  if (!config.projectID.trim()) {
    throw new ManiTrustError('Project ID cannot be empty', 'INVALID_PROJECT_ID');
  }
  
  if (!config.apiKey.trim()) {
    throw new ManiTrustError('API key cannot be empty', 'INVALID_API_KEY');
  }
  
  // Validate boolean fields
  if (typeof config.automaticContactPermission !== 'boolean') {
    throw new ManiTrustError('automaticContactPermission must be a boolean', 'INVALID_BOOLEAN');
  }
  
  if (typeof config.automaticPushPermission !== 'boolean') {
    throw new ManiTrustError('automaticPushPermission must be a boolean', 'INVALID_BOOLEAN');
  }
};

/**
 * Validates contact data object
 * @param {Object} data - Contact data to validate
 * @throws {ManiTrustError} - Throws error if validation fails
 */
const validateContactData = (data) => {
  if (!data || typeof data !== 'object') {
    throw new ManiTrustError('Contact data object is required', 'INVALID_CONTACT_DATA');
  }
  
  // At least one contact field should be present
  const contactFields = ['name', 'lastName', 'phone', 'imageUrl', 'mark', 'status', 'createdAt'];
  const hasValidField = contactFields.some(field => data[field] !== undefined && data[field] !== null);
  
  if (!hasValidField) {
    throw new ManiTrustError('Contact data must contain at least one valid field', 'EMPTY_CONTACT_DATA');
  }
  
  // Validate status if provided
  if (data.status && !['add', 'delete'].includes(data.status)) {
    throw new ManiTrustError('Status must be either "add" or "delete"', 'INVALID_STATUS', { status: data.status });
  }
};

const ManiTrust = {
  /**
   * Configure the ManiTrust SDK
   * @param {Object} config - Configuration object
   * @throws {ManiTrustError} - Throws error if configuration is invalid
   */
  configureSDK: (config) => {
    if (Platform.OS !== 'ios' && Platform.OS !== 'android') {
      console.warn('ManiTrust SDK is only available on iOS and Android');
      return;
    }
    
    try {
      validateConfig(config);
      ManiTrustBridge.configureSDK(config);
    } catch (error) {
      if (error instanceof ManiTrustError) {
        throw error;
      }
      throw new ManiTrustError('Failed to configure SDK', 'CONFIG_ERROR', error.message);
    }
  },
  
  /**
   * Register a device for push notifications
   * @param {string} token - Device push notification token
   * @param {string} phone - Phone number
   * @returns {Promise<Object>} - Registration response
   * @throws {ManiTrustError} - Throws error if registration fails
   */
  registeredDevice: async (token, phone) => {
    if (Platform.OS !== 'ios' && Platform.OS !== 'android') {
      throw new ManiTrustError('ManiTrust SDK is only available on iOS and Android', 'PLATFORM_NOT_SUPPORTED');
    }
    
    if (!token || typeof token !== 'string' || !token.trim()) {
      throw new ManiTrustError('Token is required and must be a non-empty string', 'INVALID_TOKEN');
    }
    
    if (!phone || typeof phone !== 'string' || !phone.trim()) {
      throw new ManiTrustError('Phone number is required and must be a non-empty string', 'INVALID_PHONE');
    }
    
    if (!isValidPhoneNumber(phone)) {
      throw new ManiTrustError('Invalid phone number format', 'INVALID_PHONE_FORMAT', { phone });
    }
    
    try {
      return await ManiTrustBridge.registeredDevice(token, phone);
    } catch (error) {
      throw new ManiTrustError('Failed to register device', 'REGISTRATION_ERROR', error.message);
    }
  },
  
  /**
   * Remove a device from push notifications
   * @param {string} token - Device push notification token
   * @param {string} phone - Phone number
   * @returns {Promise<Object>} - Removal response
   * @throws {ManiTrustError} - Throws error if removal fails
   */
  removeDevice: async (token, phone) => {
    if (Platform.OS !== 'ios' && Platform.OS !== 'android') {
      throw new ManiTrustError('ManiTrust SDK is only available on iOS and Android', 'PLATFORM_NOT_SUPPORTED');
    }
    
    if (!token || typeof token !== 'string' || !token.trim()) {
      throw new ManiTrustError('Token is required and must be a non-empty string', 'INVALID_TOKEN');
    }
    
    if (!phone || typeof phone !== 'string' || !phone.trim()) {
      throw new ManiTrustError('Phone number is required and must be a non-empty string', 'INVALID_PHONE');
    }
    
    if (!isValidPhoneNumber(phone)) {
      throw new ManiTrustError('Invalid phone number format', 'INVALID_PHONE_FORMAT', { phone });
    }
    
    try {
      return await ManiTrustBridge.removeDevice(token, phone);
    } catch (error) {
      throw new ManiTrustError('Failed to remove device', 'REMOVAL_ERROR', error.message);
    }
  },
  
  /**
   * Setup contact from push notification data
   * @param {Object} data - Contact data
   * @throws {ManiTrustError} - Throws error if contact data is invalid
   */
  setupContact: (data) => {
    if (Platform.OS !== 'ios' && Platform.OS !== 'android') {
      console.warn('ManiTrust SDK is only available on iOS and Android');
      return;
    }
    
    try {
      validateContactData(data);
      ManiTrustBridge.setupContact(data);
    } catch (error) {
      if (error instanceof ManiTrustError) {
        throw error;
      }
      throw new ManiTrustError('Failed to setup contact', 'CONTACT_ERROR', error.message);
    }
  }
};

export default ManiTrust;
