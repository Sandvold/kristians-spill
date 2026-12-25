#!/bin/sh
set -e
cd "$(dirname "$0")"
JAR=$(ls /usr/lib/android-sdk/platforms/*/android.jar | head -1)
rm -rf build && mkdir -p build/classes
javac -nowarn -source 8 -target 8 -bootclasspath "$JAR" -d build/classes src/no/stjernesiktet/spill/*.java
dalvik-exchange --dex --output=build/classes.dex build/classes
aapt package -f -M AndroidManifest.xml -S res -A assets -I "$JAR" -0 arsc -F build/unsigned.apk
(cd build && zip -q unsigned.apk classes.dex)
zipalign -f -p 4 build/unsigned.apk build/aligned.apk
[ -f stjerne.keystore ] || keytool -genkeypair -keystore stjerne.keystore -storepass stjernesiktet -keypass stjernesiktet -alias a -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Stjernesiktet"
apksigner sign --ks stjerne.keystore --ks-pass pass:stjernesiktet --out Stjernesiktet.apk build/aligned.apk
apksigner verify --verbose Stjernesiktet.apk
aapt dump badging Stjernesiktet.apk | head -8
ls -l Stjernesiktet.apk
