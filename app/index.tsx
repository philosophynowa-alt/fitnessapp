import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import * as Location from "expo-location";
import * as NavigationBar from "expo-navigation-bar";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import * as Progress from "react-native-progress";

let weatherPermissionChecked = false;

const motivationalWeek = [
  "Yeni bir başlangıç için hazır ol!",
  "Bugün kendine iyi davran!",
  "Yarı yolda, harika gidiyorsun!",
  "Her nefesinde güç var!",
  "Haftayı güçlü kapat!",
  "Rahatla ve kendini ödüllendir!",
  "Gelecek haftaya hazırlık yap!",
];

export default function Dashboard() {
  const [waterIntake, setWaterIntake] = useState(0);
  const [waterGoal, setWaterGoal] = useState(8);
  const [userName, setUserName] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [bmi, setBmi] = useState<string | null>(null);
  const [quitDays, setQuitDays] = useState<number | null>(null);

  const router = useRouter();
  const fadeQuit = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(fadeQuit, {
          toValue: 0.7,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(fadeQuit, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  useEffect(() => {
    if (Platform.OS === "android") {
      (async () => {
        try {
          await NavigationBar.setVisibilityAsync("visible");
          await NavigationBar.setBehaviorAsync("inset-swipe");
          await NavigationBar.setBackgroundColorAsync("#000000");
        } catch (e) {}
      })();
    }
  }, []);

  useEffect(() => {
    const loadName = async () => {
      const storedName = await AsyncStorage.getItem("name");
      if (storedName) setUserName(storedName);
    };
    loadName();
  }, []);

  const loadBMI = async () => {
    const heightStr = await AsyncStorage.getItem("height");
    const weightStr = await AsyncStorage.getItem("weight");

    if (!heightStr || !weightStr) {
      setBmi(null);
      return;
    }

    const height = parseFloat(heightStr) / 100;
    const weight = parseFloat(weightStr);

    if (!height || !weight) {
      setBmi(null);
      return;
    }

    const calculated = (weight / (height * height)).toFixed(1);
    setBmi(calculated);
  };

  useFocusEffect(
    React.useCallback(() => {
      loadBMI();
    }, [])
  );

  const loadWater = async () => {
    const saved = await AsyncStorage.getItem("water");
    const savedGoal = await AsyncStorage.getItem("water_goal");

    if (saved) setWaterIntake(parseInt(saved));
    if (savedGoal) setWaterGoal(parseInt(savedGoal));
  };

  useFocusEffect(
    React.useCallback(() => {
      loadWater();
    }, [])
  );

  useEffect(() => {
    let mounted = true;

    const fetchWeather = async () => {
      try {
        const { status } = await Location.getForegroundPermissionsAsync();
        if (status !== "granted") return;

        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Lowest,
        });

        const { latitude, longitude } = location.coords;

        const response = await axios.get(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`
        );

        if (mounted) setWeather(response.data.current_weather);
      } catch (error) {
        console.log("Hava alınamadı:", error);
      }
    };

    const handlePermission = async () => {
      if (weatherPermissionChecked) return;
      weatherPermissionChecked = true;

      const saved = await AsyncStorage.getItem("location_permission_state");

      if (saved === "denied") return;
      if (saved === "granted") return fetchWeather();

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === "granted") {
        await AsyncStorage.setItem("location_permission_state", "granted");
        fetchWeather();
      } else {
        await AsyncStorage.setItem("location_permission_state", "denied");
      }
    };

    handlePermission();
    return () => {
      mounted = false;
    };
  }, []);

  // 🚭 Quit smoking gün sayısı
  useEffect(() => {
    const calculateQuitDays = async () => {
      const saved = await AsyncStorage.getItem("quit_smoking_date");
      if (!saved) return;

      const lastDate = new Date(saved).getTime();
      const now = Date.now();

      // Farkı gün olarak hesapla
      const diffDays = Math.floor((now - lastDate) / (1000 * 60 * 60 * 24));
      setQuitDays(diffDays);
    };

    calculateQuitDays();

    // 24 saatte bir gün sayısını otomatik güncelle
    const interval = setInterval(calculateQuitDays, 1000 * 60 * 60 * 24);
    return () => clearInterval(interval);
  }, []);

  const waterProgress = waterIntake / waterGoal;

  const todayIndex = new Date().getDay();
  const todayMotivation = motivationalWeek[(todayIndex + 6) % 7];

  return (
    <LinearGradient colors={["#0f2027", "#203a43", "#2c5364"]} style={styles.gradient}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.headerRow}>
            <Text style={styles.welcomeText}>Hoş geldin {userName}</Text>
            <TouchableOpacity
              onPress={() => router.push("/calendar")}
              style={styles.calendarButton}
            >
              <Ionicons name="calendar-outline" size={42} color="#fff" />
            </TouchableOpacity>
          </View>

          <View style={styles.cardContainer}>
            {/* WATER */}
            <TouchableOpacity
              style={[styles.card, { backgroundColor: "#26C6DA" }]}
              onPress={() => router.push("/water")}
            >
              <Ionicons name="water" size={32} color="#fff" />
              <Text style={styles.cardTitle}>Su</Text>
              <Text style={styles.cardValue}>{waterIntake} / {waterGoal}</Text>
              <View style={styles.circleContainer}>
                <Progress.Circle
                  size={50}
                  progress={waterProgress}
                  unfilledColor="#ffffff20"
                  borderWidth={0}
                  thickness={6}
                />
              </View>
            </TouchableOpacity>

            {/* WEATHER */}
            <View style={[styles.card, { backgroundColor: "rgba(255,255,255,0.1)" }]}>
              <Ionicons name="cloud-outline" size={32} color="#fff" />
              <Text style={styles.cardTitle}>Hava</Text>
              {weather ? (
                <>
                  <Text style={styles.cardValue}>
                    {Math.round(weather.temperature)}°C
                  </Text>
                  <Text style={styles.smallText}>{weather.windspeed} km/h</Text>
                </>
              ) : (
                <Text style={styles.smallText}>Yükleniyor...</Text>
              )}
            </View>

            {/* BMI */}
            <View style={[styles.card, { backgroundColor: "#FF7043" }]}>
              <Ionicons name="body-outline" size={32} color="#fff" />
              <Text style={styles.cardTitle}>BMI</Text>
              <Text style={styles.cardValue}>{bmi ?? "—"}</Text>
            </View>

            {/* RECIPES */}
            <TouchableOpacity
              style={[styles.card, { backgroundColor: "#8E44AD" }]}
              onPress={() => router.push("/recipes")}
            >
              <Ionicons name="restaurant" size={32} color="#fff" />
              <Text style={styles.cardTitle}>Yemek Tarifleri</Text>
              <Text style={styles.smallText}>Kilo Alma / Verme</Text>
            </TouchableOpacity>

            {/* FACE YOGA */}
            <TouchableOpacity
              style={[styles.card, { backgroundColor: "#6C5CE7" }]}
              onPress={() => router.push("/face-yoga")}
            >
              <Ionicons name="happy-outline" size={32} color="#fff" />
              <Text style={styles.cardTitle}>Yüz Yogası</Text>
              <Text style={styles.smallText}>Günlük Egzersizler</Text>
            </TouchableOpacity>

            {/* 🚭 QUIT SMOKING */}
            <TouchableOpacity
              onPress={() => router.push("/quit-smoking")}
              style={[styles.card, { backgroundColor: "#2ECC71", justifyContent: "center", paddingVertical: 12 }]}
            >
              <Text style={styles.quitMotivation}>
                {quitDays === null ? "0 Gün" : `${quitDays} Gün`}
              </Text>
              <Text style={styles.quitMotivationText}>
                {(() => {
                  const messages = [
                    "Bugün harika gidiyorsun!",
                    "Kendine güven, devam et!",
                    "Her nefesinle güçleniyorsun!",
                    "Küçük adımlar büyük fark yaratır.",
                    "Güç sende, bırakma!",
                    "Her gün bir zaferdir.",
                    "Sabırlı ol, sonuçlar geliyor.",
                    "Daha sağlıklısın, hissediyorsun!",
                    "Kararlı ol, hedefe yakınsın!",
                    "Bugün kendinle gurur duy.",
                    "Her gün yeni bir başlangıçtır.",
                    "Güçlü kal, ilerlemeye devam et.",
                    "Her nefes bir başarıdır.",
                    "Hedefine odaklan, bırakma!",
                    "Sen bunu başarabilirsin!"
                  ];
                  if (!quitDays) return messages[0];
                  return messages[(quitDays - 1) % 15];
                })()}
              </Text>
            </TouchableOpacity>

          </View>

          <View style={styles.todayMotivationContainer}>
            <Text style={styles.todayMotivation}>{todayMotivation}</Text>
          </View>

        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  scrollContent: {
    alignItems: "center",
    paddingTop: 40,
    paddingBottom: 40,
  },
  headerRow: {
    width: "90%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  welcomeText: { color: "#fff", fontSize: 20, fontWeight: "600" },
  calendarButton: { borderRadius: 25, padding: 2 },

  cardContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: 10,
  },

  card: {
    width: 150,
    height: 155,
    borderRadius: 20,
    margin: 10,
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
  },

  cardTitle: { color: "#fff", fontSize: 16, marginTop: 5 },
  cardValue: { color: "#fff", fontSize: 20, fontWeight: "bold", marginTop: 5 },
  smallText: { color: "#fff", fontSize: 14, marginTop: 4 },
  circleContainer: { marginTop: 10 },

  quitMotivation: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
  },

  quitMotivationText: {
    color: "#fff",
    fontSize: 12,
    textAlign: "center",
    marginTop: 6,
    lineHeight: 16,
  },

  todayMotivationContainer: {
    marginTop: 30,
    width: "90%",
    paddingVertical: 20,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },

  todayMotivation: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 26,
  },
});
