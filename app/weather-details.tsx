import { Ionicons } from "@expo/vector-icons"; // ✅ Doğru import Expo için
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useRef } from "react";
import { Animated, StyleSheet, Text, TouchableWithoutFeedback, View } from "react-native";

export default function WeatherDetail() {
  const router = useRouter();
  const { weather } = useLocalSearchParams();
  const data = JSON.parse(weather as string);

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.85,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start(() => router.back());
  };

  return (
    <LinearGradient colors={["#141E30", "#243B55"]} style={styles.container}>
      {/* 🔙 Geri Dön Butonu */}
      <TouchableWithoutFeedback onPressIn={handlePressIn} onPressOut={handlePressOut}>
        <Animated.View style={[styles.backButton, { transform: [{ scale: scaleAnim }] }]}>
          <Ionicons name="arrow-back-outline" size={28} color="#fff" />
        </Animated.View>
      </TouchableWithoutFeedback>

      {/* 🔤 Başlık */}
      <Text style={styles.title}>Detaylı Hava Durumu</Text>

      {/* 🌦️ Bilgi Kartı */}
      <View style={styles.card}>
        <Text style={styles.info}>🌡️ Sıcaklık: {data.temperature}°C</Text>
        <Text style={styles.info}>💨 Rüzgar: {data.windspeed} km/h</Text>
        <Text style={styles.info}>🕒 Zaman: {data.time}</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  backButton: {
    position: "absolute",
    top: 70,   // biraz daha aşağı kaydırıldı
    left: 20,  // hafif sağa kaydırma istersen 25 yapabilirsin
  },
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 20,
    borderRadius: 16,
    width: "85%",
  },
  info: {
    color: "#fff",
    fontSize: 18,
    marginBottom: 10,
  },
});
