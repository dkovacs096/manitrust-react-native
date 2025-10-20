/**
 * Configuration interface for ManiTrust SDK
 */
export interface ManiTrustConfig {
  /** The base URL for the ManiTrust API */
  url: string;
  /** Your project ID from the ManiTrust admin panel */
  projectID: string;
  /** Your API key for authentication */
  apiKey: string;
  /** Whether to automatically request contact permissions */
  automaticContactPermission: boolean;
  /** Whether to automatically request push notification permissions */
  automaticPushPermission: boolean;
}

/**
 * Response interface for ManiTrust API calls
 */
export interface ManiTrustResponse {
  /** Whether the operation was successful */
  isSuccess: boolean;
  /** Response message from the server */
  message: string;
  /** HTTP status code */
  statusCode: number;
}

/**
 * Contact data interface for push notification payloads
 */
export interface ContactData {
  /** Contact name */
  name?: string;
  /** Contact last name */
  lastName?: string;
  /** Contact phone number */
  phone?: string;
  /** Contact image URL */
  imageUrl?: string;
  /** Contact mark/label */
  mark?: string;
  /** Contact status (add/delete) */
  status?: 'add' | 'delete';
  /** Creation timestamp */
  createdAt?: string;
  /** Additional contact properties */
  [key: string]: any;
}

/**
 * Error interface for ManiTrust operations
 */
export interface ManiTrustError extends Error {
  /** Error code */
  code?: string;
  /** Additional error details */
  details?: any;
}

/**
 * Main ManiTrust SDK interface
 */
declare class ManiTrustSDK {
  /**
   * Configure the ManiTrust SDK with your project settings
   * @param config Configuration object with required parameters
   * @throws {ManiTrustError} Throws error if configuration is invalid
   */
  configureSDK(config: ManiTrustConfig): void;

  /**
   * Register a device for push notifications
   * @param token Device push notification token
   * @param phone Phone number associated with the device
   * @returns Promise that resolves with registration response
   * @throws {ManiTrustError} Throws error if registration fails
   */
  registeredDevice(token: string, phone: string): Promise<ManiTrustResponse>;

  /**
   * Remove a device from push notifications
   * @param token Device push notification token
   * @param phone Phone number associated with the device
   * @returns Promise that resolves with removal response
   * @throws {ManiTrustError} Throws error if removal fails
   */
  removeDevice(token: string, phone: string): Promise<ManiTrustResponse>;

  /**
   * Setup contact from push notification data
   * @param data Contact data from push notification payload
   * @throws {ManiTrustError} Throws error if contact data is invalid
   */
  setupContact(data: ContactData): void;
}

declare const ManiTrust: ManiTrustSDK;

export default ManiTrust;

