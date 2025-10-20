# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-01-15

### Added
- Initial release of React Native ManiTrust SDK Bridge
- iOS native integration with ManiTrust Swift SDK
- TypeScript support with comprehensive type definitions
- Device registration and removal for push notifications
- Contact management from push notification data
- Comprehensive error handling and validation
- Input validation for phone numbers and URLs
- Custom error classes with detailed error codes
- Platform-specific checks (iOS only)
- Complete documentation and examples
- Example React Native app integration
- CocoaPods podspec for easy installation
- Swift Package Manager dependency support

### Features
- `configureSDK()` - Configure the ManiTrust SDK with project settings
- `registeredDevice()` - Register device for push notifications
- `removeDevice()` - Remove device from push notifications
- `setupContact()` - Setup contact from push notification data

### Technical Details
- React Native 0.60.0+ support
- iOS 14.0+ deployment target
- Swift 5.0+ compatibility
- TypeScript definitions included
- Comprehensive error handling
- Input validation and sanitization
- Platform-specific implementations

