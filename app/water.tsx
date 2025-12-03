// ✅ app/water.tsx — Su Takip + Haftalık Grafik (Optimize)
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Animated, Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { LineChart } from "react-native-chart-kit";
import * as Progress from "react-native-progress";

export default function WaterPage() {
  const router = useRouter();
  const [water, setWater] = useState(0);
  const [goal, setGoal] = useState(8);

  const [history, setHistory] = useState<Record<string, number>>({});
  const [confettiAnim] = useState(new Animated.Value(0));

  const screenWidth = Dimensions.get("window").width;
  const progress = water / goal;

  // 🎉 Konfeti
  const runConfetti = () => {
    Animated.sequence([
      Animated.timing(confettiAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(confettiAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();
  };

  // 🟦 Su ekle
  const addWater = async () => {
    if (water < goal) {
      const newVal = water + 1;
      setWater(newVal);
      await AsyncStorage.setItem("water", newVal.toString());
      saveToHistory(newVal);
      if (newVal === goal) runConfetti();
    }
  };

  // 🔽 Su azalt
  const removeWater = async () => {
    if (water > 0) {
      const newVal = water - 1;
      setWater(newVal);
      await AsyncStorage.setItem("water", newVal.toString());
      saveToHistory(newVal);
    }
  };

  // 🕒 Günlük kayıt
  const saveToHistory = async (val: number) => {
    const today = new Date().toISOString().slice(0, 10);
    const updated = { ...history, [today]: val };
    setHistory(updated);
    await AsyncStorage.setItem("water_history", JSON.stringify(updated));
  };

  // 🕒 Yeni gün sıfırla
  const resetIfNewDay = async () => {
    const savedDate = await AsyncStorage.getItem("water_date");
    const today = new Date().toDateString();
    if (savedDate !== today) {
      await AsyncStorage.setItem("water", "0");
      await AsyncStorage.setItem("water_date", today);
      setWater(0);
      saveToHistory(0);
    }
  };

  useEffect(() => {
    const load = async () => {
      const savedWater = await AsyncStorage.getItem("water");
      const savedGoal = await AsyncStorage.getItem("water_goal");
      const savedHistory = await AsyncStorage.getItem("water_history");

      if (savedWater) setWater(parseInt(savedWater));
      if (savedGoal) setGoal(parseInt(savedGoal));
      if (savedHistory) setHistory(JSON.parse(savedHistory));

      resetIfNewDay();
    };
    load();
  }, []);

  // 🎯 Hedef butonları
  const increaseGoal = async () => {
    const g = goal + 1;
    setGoal(g);
    await AsyncStorage.setItem("water_goal", g.toString());
  };

  const decreaseGoal = async () => {
    if (goal > 3) {
      const g = goal - 1;
      setGoal(g);
      await AsyncStorage.setItem("water_goal", g.toString());
    }
  };

  // 📊 Haftalık grafik verisi
  const getWeeklyChartData = () => {
    const from = new Date();
    from.setDate(from.getDate() - 6);

    const labels: string[] = [];
    const data: number[] = [];

    for (let i = 0; i < 7; i++) {
      const day = new Date(from);
      day.setDate(from.getDate() + i);

      const key = day.toISOString().slice(0, 10);
      labels.push(day.getDate().toString());
      data.push(history[key] ?? 0);
    }

    return { labels, data };
  };

  const weekly = getWeeklyChartData();

  return (
    <LinearGradient colors={["#0f2027", "#203a43", "#2c5364"]} style={styles.container}>
      
      {/* 🔙 Geri */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={30} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Su Takibi</Text>
        <View style={{ width: 30 }} />
      </View>

      {/* 🎉 Konfeti */}
      <Animated.View 
        style={[
          styles.confetti, 
          { opacity: confettiAnim, transform: [{ scale: confettiAnim }] }
        ]}
      >
        <Text style={{ fontSize: 40 }}>🎉</Text>
      </Animated.View>

      {/* 📦 Kart */}
      <View style={styles.card}>
        <Ionicons name="water" size={50} color="#4FC3F7" />
        <Text style={styles.title}>Bugünkü Su</Text>
        <Text style={styles.amount}>{water} / {goal}</Text>

        <Progress.Circle
          size={110}
          progress={progress}
          color="#4FC3F7"
          unfilledColor="#ffffff30"
          borderWidth={0}
          thickness={8}
          style={{ marginTop: 15 }}
        />

        {/* ➕ ➖ */}
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.circleButton} onPress={removeWater}>
            <Ionicons name="remove" size={22} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.circleButton} onPress={addWater}>
            <Ionicons name="add" size={22} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* 🎯 Hedef */}
        <Text style={styles.goalLabel}>Günlük Hedef</Text>

        <View style={styles.goalRow}>
          <TouchableOpacity style={styles.goalButton} onPress={decreaseGoal}>
            <Ionicons name="remove-circle" size={26} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.goalText}>{goal} bardak</Text>

          <TouchableOpacity style={styles.goalButton} onPress={increaseGoal}>
            <Ionicons name="add-circle" size={26} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* 📊 Haftalık Grafik */}
      <Text style={styles.chartTitle}>Son 7 Gün</Text>

      <LineChart
        data={{
          labels: weekly.labels,
          datasets: [{ data: weekly.data }],
        }}
        width={screenWidth * 0.9}
        height={160}
        chartConfig={{
          backgroundGradientFrom: "#203a43",
          backgroundGradientTo: "#2c5364",
          decimalPlaces: 0,
          color: (o) => `rgba(79,195,247,${o})`,
          labelColor: () => "#fff",
        }}
        style={styles.chart}
        bezier
      />

    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60 },
  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  headerTitle: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  backButton: { padding: 6 },

  card: {
    width: "90%",
    alignSelf: "center",
    backgroundColor: "rgba(255,255,255,0.09)",
    borderRadius: 18,
    padding: 18,
    alignItems: "center",
  },

  title: { color: "#fff", fontSize: 18, marginTop: 5 },
  amount: { color: "#fff", fontSize: 28, fontWeight: "700", marginTop: 5 },

  buttonRow: { flexDirection: "row", marginTop: 20 },
  circleButton: {
    width: 45,
    height: 45,
    borderRadius: 50,
    backgroundColor: "#4FC3F7",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 15,
  },

  goalLabel: { color: "#fff", marginTop: 15, fontSize: 16, fontWeight: "600" },
  goalRow: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  goalButton: { paddingHorizontal: 8 },
  goalText: { color: "#fff", fontSize: 18, marginHorizontal: 10 },

  confetti: { position: "absolute", top: 100, alignSelf: "center" },

  chartTitle: {
    color: "#fff",
    fontSize: 16,
    marginTop: 22,
    alignSelf: "center",
    marginBottom: 8,
  },
  chart: {
    borderRadius: 15,
    alignSelf: "center",
  },
});
