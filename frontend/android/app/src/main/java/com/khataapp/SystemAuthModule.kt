package com.khataapp

import android.app.Activity
import android.app.KeyguardManager
import android.content.Context
import android.content.Intent
import android.hardware.biometrics.BiometricManager
import android.hardware.biometrics.BiometricPrompt
import android.os.Build
import android.os.CancellationSignal
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.BaseActivityEventListener
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class SystemAuthModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    private var pendingPromise: Promise? = null

    private val activityEventListener = object : BaseActivityEventListener() {
        override fun onActivityResult(
            activity: Activity,
            requestCode: Int,
            resultCode: Int,
            data: Intent?
        ) {
            if (requestCode == REQUEST_CODE_CONFIRM_CREDENTIALS) {
                val promise = pendingPromise
                pendingPromise = null
                if (promise != null) {
                    val result = Arguments.createMap()
                    if (resultCode == Activity.RESULT_OK) {
                        result.putBoolean("success", true)
                    } else {
                        result.putBoolean("success", false)
                        result.putBoolean("cancelled", true)
                        result.putString("message", "System authentication cancelled.")
                    }
                    promise.resolve(result)
                }
            }
        }
    }

    init {
        reactContext.addActivityEventListener(activityEventListener)
    }

    override fun getName(): String = "SystemAuth"

    @ReactMethod
    fun isDeviceSecure(promise: Promise) {
        try {
            val keyguardManager =
                reactContext.getSystemService(Context.KEYGUARD_SERVICE) as? KeyguardManager
            promise.resolve(keyguardManager?.isDeviceSecure == true)
        } catch (e: Exception) {
            promise.resolve(false)
        }
    }

    @ReactMethod
    fun authenticate(title: String, subtitle: String, promise: Promise) {
        val activity = reactContext.currentActivity
        if (activity == null) {
            val result = Arguments.createMap().apply {
                putBoolean("success", false)
                putString("message", "Unable to open system lock screen right now.")
            }
            promise.resolve(result)
            return
        }

        val keyguardManager =
            activity.getSystemService(Context.KEYGUARD_SERVICE) as? KeyguardManager

        if (keyguardManager == null || !keyguardManager.isDeviceSecure) {
            val result = Arguments.createMap().apply {
                putBoolean("success", false)
                putBoolean("noDeviceLock", true)
                putString(
                    "message",
                    "No screen lock (PIN, Pattern, Password, or Biometric) is set on this device."
                )
            }
            promise.resolve(result)
            return
        }

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            val biometricManager = activity.getSystemService(BiometricManager::class.java)
            val authenticators =
                BiometricManager.Authenticators.BIOMETRIC_STRONG or
                    BiometricManager.Authenticators.BIOMETRIC_WEAK or
                    BiometricManager.Authenticators.DEVICE_CREDENTIAL

            if (biometricManager?.canAuthenticate(authenticators) == BiometricManager.BIOMETRIC_SUCCESS) {
                activity.runOnUiThread {
                    try {
                        val prompt = BiometricPrompt.Builder(activity)
                            .setTitle(title.ifBlank { "Unlock Password Vault" })
                            .setSubtitle(subtitle.ifBlank { "Verify your phone lock to continue" })
                            .setAllowedAuthenticators(authenticators)
                            .build()

                        prompt.authenticate(
                            CancellationSignal(),
                            activity.mainExecutor,
                            object : BiometricPrompt.AuthenticationCallback() {
                                override fun onAuthenticationSucceeded(
                                    authResult: BiometricPrompt.AuthenticationResult?
                                ) {
                                    super.onAuthenticationSucceeded(authResult)
                                    val result = Arguments.createMap().apply {
                                        putBoolean("success", true)
                                    }
                                    promise.resolve(result)
                                }

                                override fun onAuthenticationError(
                                    errorCode: Int,
                                    errString: CharSequence?
                                ) {
                                    super.onAuthenticationError(errorCode, errString)
                                    val cancelled =
                                        errorCode == BiometricPrompt.BIOMETRIC_ERROR_USER_CANCELED ||
                                            errorCode == BiometricPrompt.BIOMETRIC_ERROR_CANCELED
                                    val result = Arguments.createMap().apply {
                                        putBoolean("success", false)
                                        putBoolean("cancelled", cancelled)
                                        putString(
                                            "message",
                                            errString?.toString() ?: "Authentication failed."
                                        )
                                    }
                                    promise.resolve(result)
                                }
                            }
                        )
                    } catch (e: Exception) {
                        launchKeyguardCredential(activity, title, subtitle, promise)
                    }
                }
                return
            }
        }

        launchKeyguardCredential(activity, title, subtitle, promise)
    }

    @Suppress("DEPRECATION")
    private fun launchKeyguardCredential(
        activity: Activity,
        title: String,
        subtitle: String,
        promise: Promise
    ) {
        val keyguardManager =
            activity.getSystemService(Context.KEYGUARD_SERVICE) as? KeyguardManager
        val intent = keyguardManager?.createConfirmDeviceCredentialIntent(
            title.ifBlank { "Unlock Password Vault" },
            subtitle.ifBlank { "Enter your device PIN, pattern, or password" }
        )

        if (intent == null) {
            val result = Arguments.createMap().apply {
                putBoolean("success", false)
                putString("message", "Device credential prompt is not available.")
            }
            promise.resolve(result)
            return
        }

        pendingPromise = promise
        activity.startActivityForResult(intent, REQUEST_CODE_CONFIRM_CREDENTIALS)
    }

    companion object {
        private const val REQUEST_CODE_CONFIRM_CREDENTIALS = 9182
    }
}

