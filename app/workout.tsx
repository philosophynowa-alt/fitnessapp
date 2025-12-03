// app/workout.tsx
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useRef } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

const WORKOUTS = [
  {
    id: 1,
    name: "Bacak Antrenmanı",
    image: require("../assets/images/legs.png"),
    type: "bacak",
  },
  {
    id: 2,
    name: "Karın Antrenmanı",
    image: require("../assets/images/abs.png"),
    type: "karin",
  },
  {
    id: 3,
    name: "Kol Antrenmanı",
    image: require("../assets/images/arms.png"),
    type: "kol",
  },
  {
    id: 4,
    name: "Göğüs Antrenmanı",
    image: require("../assets/images/chest.png"),
    type: "gogus",
  },
];

export default function Workout() {
  const router = useRouter();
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
    <LinearGradient colors={["#0f2027", "#203a43", "#2c5364"]} style={styles.container}>
      {/* Üst başlık ve geri butonu */}
      <View style={styles.headerContainer}>
        <TouchableWithoutFeedback onPressIn={handlePressIn} onPressOut={handlePressOut}>
          <Animated.View style={[styles.backButton, { transform: [{ scale: scaleAnim }] }]}>
            <Ionicons name="chevron-back" size={26} color="#fff" />
          </Animated.View>
        </TouchableWithoutFeedback>

        <Text style={styles.header}>Antrenman Kategorileri</Text>
      </View>

      {/* 2x2 kart ızgarası */}
      <View style={styles.gridWrapper}>
        <FlatList
          data={WORKOUTS}
          numColumns={2}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={{ justifyContent: "space-between", marginBottom: 24 }} // <-- satırlar arası boşluk
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.cardContainer}
              activeOpacity={0.9}
              onPress={() =>
                router.push({
                  pathname: "/workoutDetail",
                  params: { type: item.type },
                })
              }
            >
              <ImageBackground
                source={item.image}
                style={styles.cardImage}
                imageStyle={{ borderRadius: 18 }}
              >
                <LinearGradient
                  colors={["rgba(0,0,0,0.05)", "rgba(0,0,0,0.6)"]}
                  style={styles.cardOverlay}
                >
                  <Text style={styles.cardTitle}>{item.name}</Text>
                </LinearGradient>
              </ImageBackground>
            </TouchableOpacity>
          )}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    marginBottom: 40,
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
  gridWrapper: {
    flex: 1,
    justifyContent: "center",
  },
  grid: {
    justifyContent: "center",
    paddingHorizontal: 10,
    paddingBottom: 60,
  },
  cardContainer: {
    flex: 1,
    aspectRatio: 1,
    margin: 12,
    borderRadius: 18,
    overflow: "hidden",
    elevation: 6,
  },
  cardImage: {
    flex: 1,
    justifyContent: "flex-end",
  },
  cardOverlay: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },
  cardTitle: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
    textAlign: "center",
  },
});
