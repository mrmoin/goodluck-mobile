# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt
# You can edit the include path and order by changing the proguardFiles
# directive in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# Add any project specific keep options here:

# Keep React Native networking classes
-keep class com.facebook.react.modules.network.** { *; }
-keep class com.facebook.react.bridge.** { *; }

# Keep OkHttp classes
-keep class okhttp3.** { *; }
-keep interface okhttp3.** { *; }
-dontwarn okhttp3.**

# Keep networking related classes
-keep class java.net.** { *; }
-keep class javax.net.** { *; }

# Keep fetch/XMLHttpRequest related classes
-keep class com.facebook.react.modules.websocket.** { *; }
