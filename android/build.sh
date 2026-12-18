#!/bin/bash
# Perlu (Ubuntu): apt install openjdk-21-jdk-headless aapt apksigner zipalign dalvik-exchange libandroid-23-java
# Update: naikkan versionCode & versionName di AndroidManifest.xml, ubah assets/index.html, lalu jalankan ini.
set -e; cd "$(dirname "$0")"; [ -d assets ] || { mkdir -p assets; cp ../index.html assets/; }
AJ=/usr/lib/android-sdk/platforms/android-23/android.jar
SANDI=$(cat keys/sandi.txt); V=$(grep -o 'versionName="[^"]*' AndroidManifest.xml | cut -d'"' -f2)
rm -rf out; mkdir -p out/cls out/dex
javac -nowarn --release 8 -cp $AJ -d out/cls $(find src -name '*.java')
dalvik-exchange --dex --min-sdk-version=21 --output=out/dex/classes.dex out/cls
aapt package -f -M AndroidManifest.xml -S res -A assets -I $AJ -F out/a.apk out/dex
zipalign -f -p 4 out/a.apk out/b.apk
apksigner sign --ks keys/kunci-petualangan-santri.p12 --ks-type PKCS12 --ks-key-alias santri --ks-pass "pass:$SANDI" --min-sdk-version 21 --out "Petualangan_Santri_v$V.apk" out/b.apk
rm -rf out *.idsig; ls -l *.apk
