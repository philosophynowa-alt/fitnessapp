import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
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
    description:
      "Yanak kaslarını güçlendirerek yüzün yukarı kalkmasına yardımcı olur.",
    duration: 30,
    image: require("../assets/faceyoga/1.jpg"),
  },
  {
    id: 2,
    name: "Çene Gerdirme",
    description: "Gıdı bölgesini toparlayarak çene hattını belirginleştirir.",
    duration: 25,
    image: require("../assets/faceyoga/2.jpg"),
  },
  {
    id: 3,
    name: "Göz Çevresi Sıkılaştırma",
    description: "Kaz ayaklarını azaltır ve göz çevresini canlandırır.",
    duration: 20,
    image: require("../assets/faceyoga/3.jpg"),
  },
  {
    id: 4,
    name: "Alın Açma",
    description: "Alın çizgilerinin görünümünü azaltır.",
    duration: 30,
    image: require("../assets/faceyoga/4.jpg"),
  },
  {
    id: 5,
    name: "Boyun Germe",
    description: "Boyun kaslarını güçlendirerek sarkmayı azaltır.",
    duration: 25,
    image: require("../assets/faceyoga/5.jpg"),
  },
  {
    id: 6,
    name: "Balon Yanak Egzersizi",
    description:
      "Yanak kaslarını güçlendiren etkili bir yüz şekillendirme hareketi.",
    duration: 20,
    image: require("../assets/faceyoga/6.jpg"),
  },
  {
    id: 7,
    name: "Gülümseme Şekillendirme",
    description: "Dudak çevresi ve elmacık kemiklerini belirginleştirir.",
    duration: 20,
    image: require("../assets/faceyoga/7.jpg"),
  },
  {
    id: 8,
    name: "Dudak Sıkılaştırma",
    description: "Ağız çevresindeki ince çizgileri azaltır.",
    duration: 25,
    image: require("../assets/faceyoga/8.jpg"),
  },
  {
    id: 9,
    name: "Kaş Kaldırma",
    description: "Kaş ve üst göz kapağı kaldırma etkisi sağlar.",
    duration: 20,
    image: require("../assets/faceyoga/9.jpg"),
  },
  {
    id: 10,
    name: "Tam Yüz Aktivasyonu",
    description: "Tüm yüz kaslarını aynı anda çalıştıran kapsamlı bir hareket.",
    duration: 40,
    image: require("../assets/faceyoga/10.jpg"),
  },
];

export default function FaceYoga() {
  const router = useRouter();

  return (
    <View style={styles.container}>

      {/* ÜST BAR */}
      <View style={styles.header}>
        {/* Geri Butonu */}
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#fff" />
        </TouchableOpacity>

        {/* Ortalanmış Başlık */}
        <Text style={styles.title}>Yüz Yogası</Text>

        {/* Başlığı tam ortalamak için sağ boşluk */}
        <View style={{ width: 28 }} />
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {faceYogaExercises.map((exercise) => (
          <TouchableOpacity
            key={exercise.id}
            style={styles.newCard}
            onPress={() =>
              router.push({
                pathname: "/face-yoga/[id]",
                params: { id: exercise.id.toString() },
              })
            }
          >
            {/* Sol tarafta yuvarlak fotoğraf */}
            <Image source={exercise.image} style={styles.newImage} />

            {/* Sağ tarafta metinler */}
            <View style={styles.newInfo}>
              <Text style={styles.newName}>{exercise.name}</Text>
              <Text style={styles.newDescription}>{exercise.description}</Text>

              <View style={styles.newBottomRow}>
                <Text style={styles.newDuration}>{exercise.duration} saniye</Text>
                <Ionicons name="chevron-forward" size={20} color="#0f2027" />
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f2027",
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  /* ÜST BAR */
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    flex: 1,
  },

  list: {
    paddingBottom: 40,
  },

  /* YENİ KART TASARIMI */
  newCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1b2a34",
    borderRadius: 15,
    marginBottom: 15,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },

  newImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 12,
    resizeMode: "cover",
  },

  newInfo: {
    flex: 1,
    justifyContent: "center",
  },

  newName: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },

  newDescription: {
    color: "#ccc",
    fontSize: 13,
    marginBottom: 8,
  },

  newBottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  newDuration: {
    color: "#7ed6df",
    fontSize: 14,
    fontWeight: "600",
  },
});
