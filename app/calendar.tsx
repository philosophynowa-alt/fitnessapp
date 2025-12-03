// app/calendar.tsx
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { Dimensions, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, { BounceIn, FadeInDown, FadeInUp } from "react-native-reanimated";

const { width } = Dimensions.get("window");
const DAYS = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];

export default function CalendarScreen() {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysInMonth = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const result: (number | null)[] = [];
    const startOffset = (firstDay + 6) % 7;
    for (let i = 0; i < startOffset; i++) result.push(null);
    for (let i = 1; i <= totalDays; i++) result.push(i);

    return result;
  }, [currentDate]);

  const changeMonth = (n: number) => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + n, 1);
    setCurrentDate(newDate);
    setSelectedDate(null);
  };

  const cellSize = (width * 0.85) / 7;

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={["#1f1c2c", "#928dab"]} style={styles.gradientBackground}>
        {/* Geri Butonu */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>

        <View style={styles.centerWrapper}>
          <Animated.View entering={FadeInDown} style={styles.calendarCard}>
            {/* Header */}
            <View style={styles.header}>
              <TouchableOpacity onPress={() => changeMonth(-1)}>
                <Ionicons name="chevron-back" size={28} color="#fff" />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>
                {currentDate.toLocaleString("tr-TR", { month: "long" })} {currentDate.getFullYear()}
              </Text>
              <TouchableOpacity onPress={() => changeMonth(1)}>
                <Ionicons name="chevron-forward" size={28} color="#fff" />
              </TouchableOpacity>
            </View>

            {/* Hafta Günleri */}
            <View style={styles.weekDays}>
              {DAYS.map((d) => (
                <Text key={d} style={[styles.weekDayText, { width: cellSize }]}>
                  {d}
                </Text>
              ))}
            </View>

            {/* Günler */}
            <View style={styles.daysGrid}>
              {daysInMonth.map((day, index) => {
                if (!day) return <View key={index} style={{ width: cellSize, height: cellSize }} />;

                const today = new Date();
                const isToday =
                  day === today.getDate() &&
                  currentDate.getMonth() === today.getMonth() &&
                  currentDate.getFullYear() === today.getFullYear();

                const isSelected = selectedDate === `${currentDate.getFullYear()}-${currentDate.getMonth() + 1}-${day}`;
                const dateString = `${currentDate.getFullYear()}-${currentDate.getMonth() + 1}-${day}`;

                const weekday = new Date(currentDate.getFullYear(), currentDate.getMonth(), day).getDay();
                const isWeekend = weekday === 0 || weekday === 6;

                return (
                  <Animated.View
                    key={index}
                    entering={BounceIn.delay(index * 10)}
                    style={{ margin: 3 }}
                  >
                    <TouchableOpacity onPress={() => setSelectedDate(dateString)}>
                      <LinearGradient
                        colors={
                          isSelected
                            ? ["#ff758c", "#ff7eb3"]
                            : isToday
                            ? ["#43e97b", "#38f9d7"]
                            : ["#3b3b3b", "#2c2c2c"]
                        }
                        style={{
                          width: cellSize - 6,
                          height: cellSize - 6,
                          borderRadius: 20,
                          justifyContent: "center",
                          alignItems: "center",
                          shadowColor: "#000",
                          shadowOffset: { width: 0, height: 5 },
                          shadowOpacity: 0.4,
                          shadowRadius: 6,
                          elevation: 5,
                        }}
                      >
                        <Text style={[styles.dayText, isWeekend && !isSelected && { color: "#FF6B6B" }]}>
                          {day}
                        </Text>
                      </LinearGradient>
                    </TouchableOpacity>
                  </Animated.View>
                );
              })}
            </View>
          </Animated.View>

          {/* Seçilen gün */}
          {selectedDate && (
            <Animated.View entering={FadeInUp} style={styles.selectedInfo}>
              <Ionicons name="calendar" size={18} color="#fff" />
              <Text style={styles.selectedInfoText}>Seçilen gün: {selectedDate}</Text>
            </Animated.View>
          )}
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradientBackground: { flex: 1, justifyContent: "center", alignItems: "center" },
  centerWrapper: { alignItems: "center" },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.3)",
    padding: 8,
    borderRadius: 12,
  },
  calendarCard: {
    width: width * 0.9,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 30,
    paddingVertical: 25,
    alignItems: "center",
  },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "85%", marginBottom: 15 },
  headerTitle: { color: "#fff", fontSize: 22, fontWeight: "bold", textTransform: "capitalize" },
  weekDays: { flexDirection: "row", justifyContent: "space-between", width: "100%", marginBottom: 10 },
  weekDayText: { color: "#ccc", fontSize: 14, textAlign: "center" },
  daysGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center" },
  dayText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  selectedInfo: {
    position: "absolute",
    bottom: 40,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.15)",
    padding: 14,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#ff7eb3",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  selectedInfoText: { color: "#fff", marginLeft: 8, fontWeight: "600" },
});