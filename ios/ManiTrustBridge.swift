import Foundation
import React
import ManiTrust_SDK  // Commented out - will be uncommented when SDK is added to Xcode

@objc(ManiTrustBridge)
class ManiTrustBridge: NSObject, RCTBridgeModule {
  
  static func moduleName() -> String! {
    return "ManiTrustBridge"
  }
  
  // Required for React Native bridge
  static func requiresMainQueueSetup() -> Bool {
    return false
  }
  
  @objc
  func configureSDK(_ config: NSDictionary) {
    guard
      let url = config["url"] as? String,
      let projectID = config["projectID"] as? String,
      let apiKey = config["apiKey"] as? String,
      let automaticContactPermission = config["automaticContactPermission"] as? Bool,
      let automaticPushPermission = config["automaticPushPermission"] as? Bool
    else {
      print("ManiTrustBridge: Invalid configuration dictionary - missing required fields")
      return
    }
    
    // Validate configuration parameters
    guard !url.isEmpty, !projectID.isEmpty, !apiKey.isEmpty else {
      print("ManiTrustBridge: Configuration parameters cannot be empty")
      return
    }
    
    print("ManiTrustBridge: Configuring SDK with URL: \(url), ProjectID: \(projectID)")
    
    // Real SDK implementation
    ManiTrustBuilder.shared.configureSDK(
      url: url,
      projectID: projectID,
      apiKey: apiKey,
      automaticContactPermission: automaticContactPermission,
      automaticPushPermission: automaticPushPermission
    )
    
    print("ManiTrustBridge: SDK configured successfully")
  }

  @objc
  func registeredDevice(_ tokenDevice: String, phoneNumber: String, resolver: @escaping RCTPromiseResolveBlock, rejecter: @escaping RCTPromiseRejectBlock) {
    // Validate input parameters
    guard !tokenDevice.isEmpty, !phoneNumber.isEmpty else {
      let error = NSError(domain: "ManiTrustBridge", code: 400, userInfo: [
        NSLocalizedDescriptionKey: "Token and phone number cannot be empty"
      ])
      rejecter("INVALID_PARAMETERS", "Token and phone number are required", error)
      return
    }
    
    print("ManiTrustBridge: Registering device with token: \(tokenDevice), phone: \(phoneNumber)")
    
    // Real SDK implementation
    ManiTrustBuilder.shared.registeredDevice(tokenDevice: tokenDevice, phoneNumber: phoneNumber) { response in
      let result: [String: Any] = [
        "isSuccess": response.isSuccess,
        "message": response.message,
        "statusCode": response.statusCode
      ]
      print("ManiTrustBridge: Device registration result - Success: \(response.isSuccess), Message: \(response.message)")
      resolver(result)
    }
  }

  @objc
  func removeDevice(_ tokenDevice: String, phoneNumber: String, resolver: @escaping RCTPromiseResolveBlock, rejecter: @escaping RCTPromiseRejectBlock) {
    // Validate input parameters
    guard !tokenDevice.isEmpty, !phoneNumber.isEmpty else {
      let error = NSError(domain: "ManiTrustBridge", code: 400, userInfo: [
        NSLocalizedDescriptionKey: "Token and phone number cannot be empty"
      ])
      rejecter("INVALID_PARAMETERS", "Token and phone number are required", error)
      return
    }
    
    print("ManiTrustBridge: Removing device with token: \(tokenDevice), phone: \(phoneNumber)")
    
    // Real SDK implementation
    ManiTrustBuilder.shared.removeDevice(tokenDevice: tokenDevice, phoneNumber: phoneNumber) { response in
      let result: [String: Any] = [
        "isSuccess": response.isSuccess,
        "message": response.message,
        "statusCode": response.statusCode
      ]
      print("ManiTrustBridge: Device removal result - Success: \(response.isSuccess), Message: \(response.message)")
      resolver(result)
    }
  }

  @objc
  func setupContact(_ contactData: NSDictionary) {
    guard let contactDict = contactData as? [AnyHashable: Any] else {
      print("ManiTrustBridge: Invalid contact data format")
      return
    }
    
    print("ManiTrustBridge: Setting up contact with data: \(contactDict)")
    
    // Real SDK implementation
    ManiTrustBuilder.shared.setupContact(contactData: contactDict)
    print("ManiTrustBridge: Contact setup completed successfully")
  }
}
