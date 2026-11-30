#pragma once

#include <string>
#include <sstream>
#include <iostream>

// Production (Release / NDEBUG): suppress developer INFO logs (HTTP payloads,
// cookie jars, AEAD previews, AuthDebug tokens, settings getValue dumps).
// Keep ERROR logs so third-party integrators still see failures.
//
// Override at compile time:
//   -DBAYUN_DEV_LOGS=1  force verbose logs in Release
//   -DBAYUN_DEV_LOGS=0  silence INFO even in Debug
#ifndef BAYUN_DEV_LOGS
#  ifdef NDEBUG
#    define BAYUN_DEV_LOGS 0
#  else
#    define BAYUN_DEV_LOGS 1
#  endif
#endif

#if defined(__ANDROID__)
  #include <android/log.h>
  #define LOG_TAG "BayunSDK"
#  if BAYUN_DEV_LOGS
  #define LOGI(...) __android_log_print(ANDROID_LOG_INFO, LOG_TAG, __VA_ARGS__)
#  else
  #define LOGI(...) ((void)0)
#  endif
  #define LOGE(...) __android_log_print(ANDROID_LOG_ERROR, LOG_TAG, __VA_ARGS__)
#elif defined(__APPLE__)
  #include <TargetConditionals.h>
  #if TARGET_OS_IPHONE
    #include <os/log.h>
#    if BAYUN_DEV_LOGS
    #define LOGI(...) os_log_info(OS_LOG_DEFAULT, __VA_ARGS__)
#    else
    #define LOGI(...) ((void)0)
#    endif
    #define LOGE(...) os_log_error(OS_LOG_DEFAULT, __VA_ARGS__)
  #else
    // macOS fallback to std::cout/stderr
#    if BAYUN_DEV_LOGS
    #define LOGI(...) do { fprintf(stdout, __VA_ARGS__); fprintf(stdout, "\n"); } while (0)
#    else
    #define LOGI(...) ((void)0)
#    endif
    #define LOGE(...) do { fprintf(stderr, __VA_ARGS__); fprintf(stderr, "\n"); } while (0)
  #endif
#else
  // Linux and other platforms
#  if BAYUN_DEV_LOGS
  #define LOGI(...) do { fprintf(stdout, __VA_ARGS__); fprintf(stdout, "\n"); } while (0)
#  else
  #define LOGI(...) ((void)0)
#  endif
  #define LOGE(...) do { fprintf(stderr, __VA_ARGS__); fprintf(stderr, "\n"); } while (0)
#endif

// Helper to send stream-style messages
inline void logOutput(const std::string& msg, bool isError = false) {
    if (!isError && !BAYUN_DEV_LOGS) {
        return;
    }
#if defined(__ANDROID__)
    if (isError)
        __android_log_print(ANDROID_LOG_ERROR, LOG_TAG, "%s", msg.c_str());
    else
        __android_log_print(ANDROID_LOG_INFO, LOG_TAG, "%s", msg.c_str());
#elif defined(__APPLE__) && TARGET_OS_IPHONE
    if (isError)
        os_log_error(OS_LOG_DEFAULT, "%{public}s", msg.c_str());
    else
        os_log_info(OS_LOG_DEFAULT, "%{public}s", msg.c_str());
#else
    if (isError)
        std::cerr << msg << std::endl;
    else
        std::cout << msg << std::endl;
#endif
}

// Stream-style macros
#define LOGI_STREAM(msg) do { \
    if (BAYUN_DEV_LOGS) { \
      std::ostringstream oss; \
      oss << msg; \
      logOutput(oss.str(), false); \
    } \
  } while (0)
#define LOGE_STREAM(msg) do { std::ostringstream oss; oss << msg; logOutput(oss.str(), true); } while (0)
