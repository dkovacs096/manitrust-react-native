package com.manitrust

import android.util.Log
import com.facebook.react.bridge.*
import com.manifone.manitrust.api.*
import java.util.concurrent.Executors

class ManiTrustBridgeModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    private var registrationToken: RegistrationToken? = null
    private var messageHandler: MessageHandler? = null
    private val executor = Executors.newSingleThreadExecutor()

    override fun getName(): String {
        return "ManiTrustBridge"
    }

    @ReactMethod
    fun configureSDK(config: ReadableMap) {
        try {
            val url = config.getString("url")
            val projectID = config.getString("projectID")
            val apiKey = config.getString("apiKey")
            val automaticContactPermission = config.getBoolean("automaticContactPermission")
            val automaticPushPermission = config.getBoolean("automaticPushPermission")

            if (url.isNullOrEmpty() || projectID.isNullOrEmpty() || apiKey.isNullOrEmpty()) {
                Log.e("ManiTrustBridge", "Invalid configuration - missing required fields")
                return
            }

            Log.d("ManiTrustBridge", "Configuring SDK with URL: $url, ProjectID: $projectID")

            // Build RegistrationToken
            registrationToken = RegistrationTokenBuilder().build(apiKey, projectID, url)

            // Build MessageHandler
            messageHandler = MessageHandlerBuilder().build(reactApplicationContext)

            Log.d("ManiTrustBridge", "SDK configured successfully")
        } catch (e: Exception) {
            Log.e("ManiTrustBridge", "Error configuring SDK: ${e.message}")
        }
    }

    @ReactMethod
    fun registeredDevice(tokenDevice: String, phoneNumber: String, promise: Promise) {
        try {
            if (tokenDevice.isEmpty() || phoneNumber.isEmpty()) {
                promise.reject("INVALID_PARAMETERS", "Token and phone number cannot be empty")
                return
            }

            if (registrationToken == null) {
                promise.reject("NOT_INITIALIZED", "SDK not initialized. Call configureSDK first.")
                return
            }

            Log.d("ManiTrustBridge", "Registering device with token: $tokenDevice, phone: $phoneNumber")

            executor.execute {
                try {
                    val result = registrationToken!!.sendTokenAndPhone(tokenDevice, phoneNumber)
                    val responseMap = Arguments.createMap().apply {
                        putBoolean("isSuccess", result.isSuccess)
                        putString("message", result.message)
                        putInt("statusCode", result.statusCode)
                    }
                    Log.d("ManiTrustBridge", "Device registration result - Success: ${result.isSuccess}, Message: ${result.message}")
                    promise.resolve(responseMap)
                } catch (e: Exception) {
                    Log.e("ManiTrustBridge", "Error registering device: ${e.message}")
                    promise.reject("REGISTRATION_ERROR", e.message ?: "Unknown error", e)
                }
            }
        } catch (e: Exception) {
            Log.e("ManiTrustBridge", "Error in registeredDevice: ${e.message}")
            promise.reject("REGISTRATION_ERROR", e.message ?: "Unknown error", e)
        }
    }

    @ReactMethod
    fun removeDevice(tokenDevice: String, phoneNumber: String, promise: Promise) {
        try {
            if (phoneNumber.isEmpty()) {
                promise.reject("INVALID_PARAMETERS", "Phone number cannot be empty")
                return
            }

            if (registrationToken == null) {
                promise.reject("NOT_INITIALIZED", "SDK not initialized. Call configureSDK first.")
                return
            }

            Log.d("ManiTrustBridge", "Removing device with phone: $phoneNumber")

            executor.execute {
                try {
                    // Android SDK only requires phone number for removal
                    val result = registrationToken!!.removePhone(phoneNumber)
                    val responseMap = Arguments.createMap().apply {
                        putBoolean("isSuccess", result.isSuccess)
                        putString("message", result.message)
                        putInt("statusCode", result.statusCode)
                    }
                    Log.d("ManiTrustBridge", "Device removal result - Success: ${result.isSuccess}, Message: ${result.message}")
                    promise.resolve(responseMap)
                } catch (e: Exception) {
                    Log.e("ManiTrustBridge", "Error removing device: ${e.message}")
                    promise.reject("REMOVAL_ERROR", e.message ?: "Unknown error", e)
                }
            }
        } catch (e: Exception) {
            Log.e("ManiTrustBridge", "Error in removeDevice: ${e.message}")
            promise.reject("REMOVAL_ERROR", e.message ?: "Unknown error", e)
        }
    }

    @ReactMethod
    fun setupContact(contactData: ReadableMap) {
        try {
            if (messageHandler == null) {
                Log.e("ManiTrustBridge", "SDK not initialized. Call configureSDK first.")
                return
            }

            Log.d("ManiTrustBridge", "Setting up contact with data: ${contactData.toString()}")

            // Convert ReadableMap to MutableMap<String, String>
            val dataMap = mutableMapOf<String, String>()
            val iterator = contactData.keySetIterator()
            while (iterator.hasNextKey()) {
                val key = iterator.nextKey()
                val value = when {
                    contactData.hasKey(key) && !contactData.getString(key).isNullOrEmpty() -> {
                        contactData.getString(key)
                    }
                    else -> {
                        try {
                            contactData.getInt(key).toString()
                        } catch (e: Exception) {
                            contactData.getDouble(key).toString()
                        }
                    }
                } ?: ""
                dataMap[key] = value
            }

            executor.execute {
                try {
                    val result = messageHandler!!.handleMessage(dataMap)
                    Log.d("ManiTrustBridge", "Contact setup result - Success: ${result.isSuccess}, Message: ${result.message}")
                } catch (e: Exception) {
                    Log.e("ManiTrustBridge", "Error setting up contact: ${e.message}")
                }
            }
        } catch (e: Exception) {
            Log.e("ManiTrustBridge", "Error in setupContact: ${e.message}")
        }
    }

    override fun onCatalystInstanceDestroy() {
        super.onCatalystInstanceDestroy()
        executor.shutdown()
    }
}
