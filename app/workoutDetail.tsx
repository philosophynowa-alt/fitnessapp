// app/workoutDetail.tsx
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useRef } from "react";
import {
  Animated,
  FlatList,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

// 🔹 Egzersiz verileri
const EXERCISES = {
  bacak: [
    {
      id: 1,
      name: "Squat",
      description: "Ayakta dur, dizlerini bük ve kalçanı geriye indir.",
      image: require("../assets/images/squat.png"),
    },
    {
      id: 2,
      name: "Lunge",
      description: "Bir adım öne at, her iki dizini 90 derece bük.",
      image: require("../assets/images/lunge.png"),
    },
    {
      id: 3,
      name: "Wall Sit",
      description: "Sırtını duvara yasla, dizlerin 90 derece olsun.",
      image: require("../assets/images/wallsit.png"),
    },
    {
      id: 4,
      name: "Calf Raise",
      description: "Topuklarını yerden kaldır, yavaşça indir.",
      image: require("../assets/images/calfraise.png"),
    },
    {
      id: 5,
      name: "Glute Bridge",
      description: "Yere uzan, dizlerini bük, kalçanı yukarı kaldır.",
      image: require("../assets/images/glutebridge.png"),
    },
  ],
  karin: [
    {
      id: 1,
      name: "Plank",
      description: "Dirseklerinin üzerinde sabit dur, vücudu düz tut.",
      image: require("../assets/images/plank.png"),
    },
    {
      id: 2,
      name: "Leg Raise",
      description: "Yere uzan, bacaklarını yukarı kaldır ve indir.",
      image: require("../assets/images/legraise.png"),
    },
    {
      id: 3,
      name: "Russian Twist",
      description: "Otur, gövdeni sağa ve sola çevir.",
      image: require("../assets/images/russiantwist.png"),
    },
    {
      id: 4,
      name: "Bicycle Crunch",
      description: "Yerde uzan, bisiklet çevirir gibi hareket et.",
      image: require("../assets/images/bicyclecrunch.png"),
    },
    {
      id: 5,
      name: "Mountain Climber",
      description: "Şınav pozisyonunda dizlerini sırayla göğsüne çek.",
      image: require("../assets/images/mountainclimber.png"),
    },
  ],
  kol: [
    {
      id: 1,
      name: "Push-up",
      description: "Eller omuz genişliğinde, göğsü yere indir ve kaldır.",
      image: require("../assets/images/pushup.png"),
    },
    {
      id: 2,
      name: "Triceps Dip",
      description: "Bir sandalye kullanarak kollarınla vücudunu indirip kaldır.",
      image: require("../assets/images/tricepsdip.png"),
    },
    {
      id: 3,
      name: "Arm Circle",
      description: "Kollarını iki yana aç, küçük daireler çiz.",
      image: require("../assets/images/armcircle.png"),
    },
    {
      id: 4,
      name: "Plank Shoulder Tap",
      description: "Plank pozisyonunda sırayla omzuna dokun.",
      image: require("../assets/images/shouldertap.png"),
    },
    {
      id: 5,
      name: "Resistance Band Curl",
      description: "Lastik bantla kollarını yukarı kaldır.",
      image: require("../assets/images/bandcurl.png"),
    },
  ],
  gogus: [
    {
      id: 1,
      name: "Incline Push-up",
      description: "Ellerini yükseltiye koy, şınav çek.",
      image: require("../assets/images/inclinepushup.png"),
    },
    {
      id: 2,
      name: "Regular Push-up",
      description: "Klasik şınav, göğsü yere indir ve kaldır.",
      image: require("../assets/images/pushup.png"),
    },
    {
      id: 3,
      name: "Wide Push-up",
      description: "Ellerini geniş aç, göğüs kaslarını çalıştır.",
      image: require("../assets/images/widepushup.png"),
    },
    {
      id: 4,
      name: "Chest Squeeze",
      description: "Ellerini göğüs önünde sıkıştır, kası hisset.",
      image: require("../assets/images/chestsqueeze.png"),
    },
    {
      id: 5,
      name: "Wall Push-up",
      description: "Duvara yaslan, kollarını bük ve düzleştir.",
      image: require("../assets/images/wallpushup.png"),
    },
  ],
};

// 🔹 Kategori başlıkları
const TITLE_MAP: Record<string, string> = {
  bacak: "Evde Bacak Antrenmanları",
  karin: "Evde Karın Antrenmanları",
  kol: "Evde Kol Antrenmanları",
  gogus: "Evde Göğüs Antrenmanları",
};

export default function WorkoutDetail() {
  const { type } = useLocalSearchParams();
  const router = useRouter();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.85, useNativeDriver: true }).start();
  };
  const handlePressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start(() => router.back());
  };

  const key = Array.isArray(type) ? type[0] : type;
  const exercises = key ? EXERCISES[key as keyof typeof EXERCISES] : [];
  const title = key ? TITLE_MAP[key as keyof typeof TITLE_MAP] : "Antrenmanlar";

  return (
    <LinearGradient colors={["#0f2027", "#203a43", "#2c5364"]} style={styles.container}>
      {/* Üst Başlık + Geri Butonu */}
      <View style={styles.headerContainer}>
        <TouchableWithoutFeedback onPressIn={handlePressIn} onPressOut={handlePressOut}>
          <Animated.View style={[styles.backButton, { transform: [{ scale: scaleAnim }] }]}>
            <Ionicons name="chevron-back" size={26} color="#fff" />
          </Animated.View>
        </TouchableWithoutFeedback>
        <Text style={styles.header}>{title}</Text>
      </View>

      {/* Egzersiz Listesi */}
      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 50 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.85}
            onPress={() =>
              router.push({
                pathname: "/exerciseDetail",
                params: { id: item.id, type: key },
              })
            }
          >
            <ImageBackground
              source={item.image}
              style={styles.imageBackground}
              imageStyle={styles.imageStyle}
            >
              <LinearGradient
                colors={["rgba(0,0,0,0.05)", "rgba(0,0,0,0.7)"]}
                style={styles.overlay}
              >
                <Text style={styles.exerciseName}>{item.name}</Text>
                <Text style={styles.exerciseDesc}>{item.description}</Text>
              </LinearGradient>
            </ImageBackground>
          </TouchableOpacity>
        )}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50 },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    marginBottom: 25,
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
  header: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
  },
  card: {
    width: "90%",
    height: 200,
    alignSelf: "center",
    borderRadius: 16,
    overflow: "hidden",
    marginVertical: 10,
    elevation: 6,
  },
  imageBackground: { flex: 1, justifyContent: "flex-end" },
  imageStyle: { borderRadius: 16 },
  overlay: {
    padding: 12,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  exerciseName: { color: "#fff", fontSize: 20, fontWeight: "700" },
  exerciseDesc: { color: "#ddd", fontSize: 14, marginTop: 4 },
});