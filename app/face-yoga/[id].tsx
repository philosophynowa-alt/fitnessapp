import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const faceYogaExercises = [
  {
    id: 1,
    name: "Elmacık Kaldırma",
    description: "Yanak kaslarını güçlendirerek yüzün yukarı kalkmasına yardımcı olur.",
    steps: [
      "Ağzını hafifçe aç.",
      "Yanak kaslarını yukarı doğru kaldır.",
      "Gözlerini hafifçe kıs.",
      "20-30 saniye pozisyonu koru.",
    ],
    duration: 30,
    image: require("../../assets/faceyoga/1.jpg"),
  },
  {
    id: 2,
    name: "Çene Gerdirme",
    description: "Gıdı bölgesini toparlayarak çene hattını belirginleştirir.",
    steps: [
      "Başını hafifçe geriye doğru at.",
      "Dudaklarını büz ve yukarı doğru uzat.",
      "Boyun kaslarını hisset.",
      "20 saniye bekle.",
    ],
    duration: 25,
    image: require("../../assets/faceyoga/2.jpg"),
  },
  {
    id: 3,
    name: "Göz Çevresi Sıkılaştırma",
    description: "Kaz ayaklarını azaltır ve göz çevresini canlandırır.",
    steps: [
      "Gözlerini hafifçe kıs.",
      "Göz çevresi kaslarını yukarı doğru çek.",
      "20 saniye bekle.",
    ],
    duration: 20,
    image: require("../../assets/faceyoga/3.jpg"),
  },
  {
    id: 4,
    name: "Alın Açma",
    description: "Alın çizgilerinin görünümünü azaltır ve alın kaslarını rahatlatır.",
    steps: [
      "Alnını yukarı doğru kaldır.",
      "Kaşlarını hafifçe yukarı çek.",
      "20-30 saniye pozisyonu koru.",
    ],
    duration: 30,
    image: require("../../assets/faceyoga/4.jpg"),
  },
  {
    id: 5,
    name: "Boyun Germe",
    description: "Boyun kaslarını güçlendirerek sarkmayı azaltır.",
    steps: [
      "Başını hafifçe yukarı kaldır.",
      "Boynunu ileri doğru uzat.",
      "20 saniye bekle.",
    ],
    duration: 25,
    image: require("../../assets/faceyoga/5.jpg"),
  },
  {
    id: 6,
    name: "Balon Yanak Egzersizi",
    description: "Yanak kaslarını güçlendiren etkili bir yüz şekillendirme hareketidir.",
    steps: [
      "Ağzına hava doldur.",
      "Havayı sağ ve sol yanak arasında dolaştır.",
      "20 saniye devam et.",
    ],
    duration: 20,
    image: require("../../assets/faceyoga/6.jpg"),
  },
  {
    id: 7,
    name: "Gülümseme Şekillendirme",
    description: "Dudak çevresi ve elmacık kemiklerini belirginleştirir.",
    steps: [
      "Dudaklarını kapat.",
      "Geniş bir gülümseme yap.",
      "20 saniye boyunca gülümsemeyi tut.",
    ],
    duration: 20,
    image: require("../../assets/faceyoga/7.jpg"),
  },
  {
    id: 8,
    name: "Dudak Sıkılaştırma",
    description: "Ağız çevresindeki ince çizgileri azaltır.",
    steps: [
      "Dudaklarını ileri doğru uzat.",
      "Gergin bir şekilde sık.",
      "20 saniye tut.",
    ],
    duration: 25,
    image: require("../../assets/faceyoga/8.jpg"),
  },
  {
    id: 9,
    name: "Kaş Kaldırma",
    description: "Kaş ve üst göz kapağı kaldırma etkisi sağlar.",
    steps: [
      "Kaşlarını yukarı kaldır.",
      "Parmaklarınla hafifçe destek ol.",
      "20 saniye bekle.",
    ],
    duration: 20,
    image: require("../../assets/faceyoga/9.jpg"),
  },
  {
    id: 10,
    name: "Tam Yüz Aktivasyonu",
    description: "Tüm yüz kaslarını aynı anda çalıştıran kapsamlı bir harekettir.",
    steps: [
      "Gözlerini sık.",
      "Dudaklarını büz.",
      "Yanaklarını yükselt.",
      "30-40 saniye tut.",
    ],
    duration: 40,
    image: require("../../assets/faceyoga/10.jpg"),
  },
];

export default function FaceYogaDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const exercise = faceYogaExercises.find((ex) => ex.id == Number(id));

  const [timer, setTimer] = useState(exercise?.duration || 0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    if (isRunning && timer > 0) {
      interval = setInterval(() => {
        setTimer((t) => {
          if (t <= 1) {
            clearInterval(interval!);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timer]);

  if (!exercise) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "#fff" }}>Egzersiz bulunamadı.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={32} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{exercise.name}</Text>
        <View style={{ width: 32 }} />
      </View>

      <Image source={exercise.image} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.description}>{exercise.description}</Text>

        <Text style={styles.sectionTitle}>Adımlar</Text>
        {exercise.steps.map((step, index) => (
          <Text key={index} style={styles.step}>• {step}</Text>
        ))}

        <View style={styles.timerBox}>
          <Text style={styles.timerText}>{timer}s</Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            setTimer(exercise.duration);
            setIsRunning(true);
          }}
        >
          <Text style={styles.buttonText}>Başla</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0f2027",
  },
  container: {
    flex: 1,
    backgroundColor: "#0f2027",
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },
  image: {
    width: "100%",
    height: 260,
    marginTop: 20,
  },
  content: {
    padding: 20,
    paddingBottom: 60,
  },
  description: {
    color: "#ddd",
    fontSize: 16,
    marginBottom: 15,
  },
  sectionTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10,
  },
  step: {
    color: "#ccc",
    marginBottom: 6,
    fontSize: 15,
  },
  timerBox: {
    alignSelf: "center",
    marginVertical: 20,
    backgroundColor: "#16222A",
    padding: 20,
    borderRadius: 15,
    minWidth: 120,
    alignItems: "center",
  },
  timerText: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "700",
  },
  button: {
    backgroundColor: "#2374ab",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});
