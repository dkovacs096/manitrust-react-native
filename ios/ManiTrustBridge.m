#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(ManiTrustBridge, NSObject)

RCT_EXTERN_METHOD(configureSDK:(NSDictionary *)config)
RCT_EXTERN_METHOD(registeredDevice:(NSString *)tokenDevice
                  phoneNumber:(NSString *)phoneNumber
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(removeDevice:(NSString *)tokenDevice
                  phoneNumber:(NSString *)phoneNumber
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(setupContact:(NSDictionary *)contactData)

@end
