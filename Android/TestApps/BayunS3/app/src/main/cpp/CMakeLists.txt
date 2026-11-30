cmake_minimum_required(VERSION 3.22.1)
project(meet_sframe_frame_crypto)

add_library(meet_sframe_frame_crypto SHARED meet_sframe_frame_crypto.cpp)
find_library(log-lib log)
target_link_libraries(meet_sframe_frame_crypto ${log-lib})
target_compile_features(meet_sframe_frame_crypto PRIVATE cxx_std_17)
# stream-webrtc-android (Chromium) uses relative C++ vtables. Absolute vtables
# make RtpSender.setFrameEncryptor SIGSEGV at AddRef (ldrsw+add+blr on vtable[0]).
target_compile_options(meet_sframe_frame_crypto PRIVATE
  -fexperimental-relative-c++-abi-vtables
)
