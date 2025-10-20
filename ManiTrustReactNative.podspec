Pod::Spec.new do |spec|
  spec.name           = "ManiTrustReactNative"
  spec.version        = "1.0.0"
  spec.summary        = "React Native wrapper for ManiTrust SDK"
  spec.description    = "This package provides a React Native bridge for ManiTrust SDK, enabling contact management and push notification features in React Native iOS apps."
  spec.homepage       = "https://github.com/dkovacs096/manitrust-react-native"
  spec.license        = { :type => "MIT" }
  spec.author         = { "ManiTrust" => "info@manitrust.com" }

  spec.source         = { :git => "https://github.com/dkovacs096/manitrust-react-native.git", :tag => "1.0.0" }
  spec.source_files   = "ios/**/*.{h,m,swift}"
  spec.swift_version  = ['5.0', '5.1', '5.2', '5.3', '5.4', '5.5', '5.6', '5.7', '5.8', '5.9']
  spec.ios.deployment_target = '14.0'
  spec.platform       = :ios, '14.0'

  spec.dependency "React-Core"
  
  # Note: ManiTrust_SDK should be added via Swift Package Manager
  # Add this dependency in Xcode: File -> Add Package Dependencies
  # URL: https://github.com/dkovacs096/ManiTrust_SDK-SPM

  # Exclude x86_64 simulator architecture for M1 compatibility
  spec.xcconfig = {
    'EXCLUDED_ARCHS[sdk=iphonesimulator*]' => 'x86_64'
  }
  spec.pod_target_xcconfig = {
    'EXCLUDED_ARCHS[sdk=iphonesimulator*]' => 'x86_64',
    'SWIFT_VERSION' => '5.0'
  }
  spec.user_target_xcconfig = {
    'EXCLUDED_ARCHS[sdk=iphonesimulator*]' => 'x86_64'
  }

  # Ensure proper linking
  spec.preserve_paths = "ios/**/*"
  spec.requires_arc = true
end
