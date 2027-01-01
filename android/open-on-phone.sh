#!/bin/bash
# Installs the test app on a virtual phone, opens it, and asks the page inside whether the game is ready.
set -euo pipefail
mkdir -p pictures
adb install -r mars-ano-na-test.apk
adb shell settings put secure immersive_mode_confirmations confirmed
adb logcat -c
adb shell am start -W -n com.marsanona.game.test/com.marsanona.game.MainActivity
trap 'adb exec-out screencap -p > pictures/last.png || true; adb logcat -d > pictures/log.txt || true' EXIT
for _ in $(seq 30); do pid=$(adb shell pidof com.marsanona.game.test || true); adb forward tcp:9222 "localabstract:webview_devtools_remote_$pid" && curl -sf localhost:9222/json >/dev/null && break; sleep 2; done
node android/open-on-phone.mjs
