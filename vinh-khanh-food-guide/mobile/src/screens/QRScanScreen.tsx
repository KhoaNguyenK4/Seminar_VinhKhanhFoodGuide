import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useLanguage } from "../i18n/LanguageContext";

const BASE_URL = "http://10.0.2.2:8080";

export default function QRScannerScreen({ navigation }: any) {

  const { lang } = useLanguage();

  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    if (!permission) return;
    if (!permission.granted) {
      requestPermission();
    }
  }, [permission]);

  const handleBarCodeScanned = async ({ data }: any) => {

    setScanned(true);

    try {

      const response = await fetch(`${BASE_URL}/api/qr-scan`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          qrValue: data,
          lang: lang, // ✅ gửi ngôn ngữ
          deviceInfo: "React Native App"
        })
      });

      const result = await response.json();

      navigation.navigate("LocationDetail", {
        location: result
      });

    } catch (error) {
      Alert.alert("Error", "Cannot connect to server");
      setScanned(false); // cho scan lại nếu lỗi
    }

  };

  if (!permission) {
    return <Text>Loading camera permission...</Text>;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={{ fontSize: 16 }}>
          Camera permission is required to scan QR code
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <CameraView
        style={StyleSheet.absoluteFillObject}
        barcodeScannerSettings={{
          barcodeTypes: ["qr"]
        }}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
      />

      <View style={styles.overlay}>
        <Text style={styles.text}>
          Scan QR Code
        </Text>
      </View>

    </View>
  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },

  overlay: {
    position: "absolute",
    bottom: 100,
    alignSelf: "center"
  },

  text: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold"
  }

});