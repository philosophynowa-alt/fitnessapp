import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useRef } from "react";
import {
    Animated,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from "react-native";

// 🔹 Egzersiz verileri (doğru bilgilerle güncellendi)
const EXERCISES = {
  bacak: [
    {
      id: 1,
      name: "Squat",
      description: "Ayakta dur, dizlerini bük ve kalçanı geriye indir.",
      image: require("../assets/images/squat.png"),
      sets: 4,
      reps: 15,
      calories: 40,
    },
    {
      id: 2,
      name: "Lunge",
      description: "Bir adım öne at, her iki dizini 90 derece bük.",
      image: require("../assets/images/lunge.png"),
      sets: 3,
      reps: 12,
      calories: 35,
    },
    {
      id: 3,
      name: "Wall Sit",
      description: "Sırtını duvara yasla, dizlerin 90 derece olsun ve pozisyonu koru.",
      image: require("../assets/images/wallsit.png"),
      sets: 3,
      reps: "30 sn",
      calories: 30,
    },
    {
      id: 4,
      name: "Calf Raise",
      description: "Topuklarını yerden kaldır, yavaşça indir.",
      image: require("../assets/images/calfraise.png"),
      sets: 4,
      reps: 20,
      calories: 25,
    },
    {
      id: 5,
      name: "Glute Bridge",
      description: "Yere uzan, dizlerini bük, kalçanı yukarı kaldır.",
      image: require("../assets/images/glutebridge.png"),
      sets: 3,
      reps: 15,
      calories: 30,
    },
  ],
  karin: [
    {
      id: 1,
      name: "Plank",
      description: "Dirseklerinin üzerinde sabit dur, vücudu düz tut.",
      image: require("../assets/images/plank.png"),
      sets: 3,
      reps: "45 sn",
      calories: 28,
    },
    {
      id: 2,
      name: "Leg Raise",
      description: "Yere uzan, bacaklarını yukarı kaldır ve indir.",
      image: require("../assets/images/legraise.png"),
      sets: 4,
      reps: 15,
      calories: 35,
    },
    {
      id: 3,
      name: "Russian Twist",
      description: "Otur, gövdeni sağa ve sola çevir.",
      image: require("../assets/images/russiantwist.png"),
      sets: 3,
      reps: 20,
      calories: 32,
    },
    {
      id: 4,
      name: "Bicycle Crunch",
      description: "Yerde uzan, bisiklet çevirir gibi hareket et.",
      image: require("../assets/images/bicyclecrunch.png"),
      sets: 4,
      reps: 20,
      calories: 38,
    },
    {
      id: 5,
      name: "Mountain Climber",
      description: "Şınav pozisyonunda dizlerini sırayla göğsüne çek.",
      image: require("../assets/images/mountainclimber.png"),
      sets: 3,
      reps: 30,
      calories: 40,
    },
  ],
  kol: [
    {
      id: 1,
      name: "Push-up",
      description: "Eller omuz genişliğinde, göğsü yere indir ve kaldır.",
      image: require("../assets/images/pushup.png"),
      sets: 4,
      reps: 12,
      calories: 40,
    },
    {
      id: 2,
      name: "Triceps Dip",
      description: "Bir sandalye kullanarak kollarınla vücudunu indirip kaldır.",
      image: require("../assets/images/tricepsdip.png"),
      sets: 3,
      reps: 12,
      calories: 30,
    },
    {
      id: 3,
      name: "Arm Circle",
      description: "Kollarını iki yana aç, küçük daireler çiz.",
      image: require("../assets/images/armcircle.png"),
      sets: 3,
      reps: "45 sn",
      calories: 20,
    },
    {
      id: 4,
      name: "Plank Shoulder Tap",
      description: "Plank pozisyonunda sırayla omzuna dokun.",
      image: require("../assets/images/shouldertap.png"),
      sets: 3,
      reps: 20,
      calories: 35,
    },
    {
      id: 5,
      name: "Resistance Band Curl",
      description: "Lastik bantla kollarını yukarı kaldır.",
      image: require("../assets/images/bandcurl.png"),
      sets: 4,
      reps: 15,
      calories: 25,
    },
  ],
  gogus: [
    {
      id: 1,
      name: "Incline Push-up",
      description: "Ellerini yükseltiye koy, şınav çek.",
      image: require("../assets/images/inclinepushup.png"),
      sets: 3,
      reps: 15,
      calories: 35,
    },
    {
      id: 2,
      name: "Regular Push-up",
      description: "Klasik şınav, göğsü yere indir ve kaldır.",
      image: require("../assets/images/pushup.png"),
      sets: 4,
      reps: 12,
      calories: 40,
    },
    {
      id: 3,
      name: "Wide Push-up",
      description: "Ellerini geniş aç, göğüs kaslarını çalıştır.",
      image: require("../assets/images/widepushup.png"),
      sets: 3,
      reps: 12,
      calories: 38,
    },
    {
      id: 4,
      name: "Chest Squeeze",
      description: "Ellerini göğüs önünde sıkıştır, kası hisset.",
      image: require("../assets/images/chestsqueeze.png"),
      sets: 3,
      reps: "40 sn",
      calories: 25,
    },
    {
      id: 5,
      name: "Wall Push-up",
      description: "Duvara yaslan, kollarını bük ve düzleştir.",
      image: require("../assets/images/wallpushup.png"),
      sets: 3,
      reps: 20,
      calories: 28,
    },
  ],
};

export default function ExerciseDetail() {
  const { id, type } = useLocalSearchParams();
  const router = useRouter();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.85, useNativeDriver: true }).start();
  };
  const handlePressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start(() => router.back());
  };

  const exerciseType = Array.isArray(type) ? type[0] : type;
  const exerciseId = Array.isArray(id) ? parseInt(id[0]) : parseInt(id);
  const exerciseList = exerciseType ? EXERCISES[exerciseType as keyof typeof EXERCISES] : [];
  const exercise = exerciseList.find((ex) => ex.id === exerciseId);

  if (!exercise) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "#fff" }}>Egzersiz bulunamadı.</Text>
      </View>
    );
  }

  return (
    <LinearGradient colors={["#141E30", "#243B55"]} style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableWithoutFeedback onPressIn={handlePressIn} onPressOut={handlePressOut}>
          <Animated.View style={[styles.backButton, { transform: [{ scale: scaleAnim }] }]}>
            <Ionicons name="chevron-back" size={26} color="#fff" />
          </Animated.View>
        </TouchableWithoutFeedback>
        <Text style={styles.header}>{exercise.name}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Image source={exercise.image} style={styles.image} resizeMode="contain" />

        <View style={styles.infoBox}>
          <Text style={styles.title}>{exercise.name}</Text>
          <Text style={styles.desc}>{exercise.description}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{exercise.sets}</Text>
              <Text style={styles.statLabel}>Set</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{exercise.reps}</Text>
              <Text style={styles.statLabel}>Tekrar</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{exercise.calories}</Text>
              <Text style={styles.statLabel}>Kalori</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.button}>
            <LinearGradient colors={["#56ab2f", "#a8e063"]} style={styles.buttonInner}>
              <Text style={styles.buttonText}>Antrenmana Başla</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50 },
  scroll: { paddingBottom: 80 },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    marginBottom: 15,
  },
  backButton: {
    position: "absolute",
    left: 15,
    top: 0,
    backgroundColor: "rgba(0,0,0,0.35)",
    padding: 10,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },
  header: { color: "#fff", fontSize: 22, fontWeight: "700", textAlign: "center" },
  image: {
    width: "90%",
    height: 250,
    borderRadius: 16,
    alignSelf: "center",
    marginVertical: 15,
  },
  infoBox: {
    backgroundColor: "rgba(255,255,255,0.1)",
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 15,
  },
  title: { color: "#fff", fontSize: 22, fontWeight: "700", marginBottom: 8 },
  desc: { color: "#ddd", fontSize: 15, lineHeight: 22 },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },
  statCard: {
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  statNumber: { color: "#a8e063", fontSize: 20, fontWeight: "700" },
  statLabel: { color: "#eee", fontSize: 13 },
  button: {
    marginTop: 25,
    alignSelf: "center",
    width: "85%",
    borderRadius: 25,
    overflow: "hidden",
  },
  buttonInner: {
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#141E30" },
});