import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useRef } from "react";
import {
  Animated,
  Image,
  ScrollView,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import Svg, { Circle } from "react-native-svg";

export default function RecipeDetail() {
  const params = useLocalSearchParams();
  const router = useRouter();

  // ------------------------------------------------------------
  // TARİFLER
  // ------------------------------------------------------------
  const gainRecipes = [
    {
      title: "Yulaflı Fıstık Ezmesi Bowl",
      image: require("../assets/recipes/gain1.png"),
      ingredients: ["1 su bardağı yulaf", "1 yemek kaşığı fıstık ezmesi", "1 muz", "Çilek"],
      steps: ["Yulafı hazırlayın", "Meyveleri ekleyin", "Üzerine fıstık ezmesi dökün"],
      calories: 420,
      protein: 18,
      carb: 55,
      fat: 12,
      portion: 1,
    },
    {
      title: "Protein Smoothie",
      image: require("../assets/recipes/gain2.png"),
      ingredients: ["1 ölçek whey", "1 muz", "300ml süt"],
      steps: ["Blender'a tüm malzemeleri ekle", "Pürüzsüz olana kadar karıştır"],
      calories: 350,
      protein: 32,
      carb: 40,
      fat: 4,
      portion: 1,
    },
    {
      title: "Avokadolu Tost",
      image: require("../assets/recipes/gain3.png"),
      ingredients: ["1 avokado", "2 dilim tam buğday ekmek", "Zeytinyağı", "Tuz"],
      steps: ["Avokadoyu ezin", "Ekmekleri kızartın", "Üzerine sürün"],
      calories: 310,
      protein: 9,
      carb: 29,
      fat: 18,
      portion: 1,
    },
    {
      title: "Tavuklu Pilav Tabak",
      image: require("../assets/recipes/gain4.png"),
      ingredients: ["150g tavuk", "1 tabak pilav", "Baharat"],
      steps: ["Tavuğu pişir", "Pilav ile servis et"],
      calories: 540,
      protein: 36,
      carb: 65,
      fat: 12,
      portion: 1,
    },
  ];

  const loseRecipes = [
    {
      title: "Fit Salata",
      image: require("../assets/recipes/lose1.png"),
      ingredients: ["Marul", "Salatalık", "Tavuk", "Zeytinyağı"],
      steps: ["Tüm malzemeleri doğra", "Bir kaseye al ve karıştır"],
      calories: 180,
      protein: 18,
      carb: 8,
      fat: 7,
      portion: 1,
    },
    {
      title: "Detoks Smoothie",
      image: require("../assets/recipes/lose2.png"),
      ingredients: ["Ispanak", "Elma", "Limon", "Su"],
      steps: ["Blender'a ekle", "Karıştır"],
      calories: 120,
      protein: 2,
      carb: 20,
      fat: 1,
      portion: 1,
    },
    {
      title: "Light Yoğurt Bowl",
      image: require("../assets/recipes/lose3.png"),
      ingredients: ["Yoğurt", "Yulaf", "Meyve"],
      steps: ["Hepsini karıştır"],
      calories: 220,
      protein: 12,
      carb: 28,
      fat: 4,
      portion: 1,
    },
    {
      title: "Sebzeli Fit Tabak",
      ingredients: ["Brokoli", "Havuç", "Tavuk"],
      steps: ["Sebzeleri haşla", "Tavuğu ekle"],
      image: require("../assets/recipes/lose4.png"),
      calories: 240,
      protein: 22,
      carb: 18,
      fat: 6,
      portion: 1,
    },
  ];

  // ------------------------------------------------------------
  // PARAMETRE OKUMA
  // ------------------------------------------------------------
  const index = Math.max(0, Number(params.index) || 0);
  const type = params.type === "gain" || params.type === "lose" ? params.type : "gain";

  const selectedRecipe = type === "gain" ? gainRecipes[index] : loseRecipes[index];

  if (!selectedRecipe) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ fontSize: 18, fontWeight: "700" }}>Tarif bulunamadı.</Text>
      </View>
    );
  }

  // ------------------------------------------------------------
  // ANİMASYON
  // ------------------------------------------------------------
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.85, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start(() =>
      router.back()
    );
  };

  // ------------------------------------------------------------
  // RETURN
  // ------------------------------------------------------------
  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Geri Butonu */}
      <TouchableWithoutFeedback onPressIn={handlePressIn} onPressOut={handlePressOut}>
        <Animated.View
          style={{
            position: "absolute",
            left: 15,
            top: 35,
            zIndex: 100,
            backgroundColor: "rgba(0,0,0,0.35)",
            padding: 12,
            borderRadius: 50,
            borderWidth: 1,
            borderColor: "rgba(255,255,255,0.15)",
            transform: [{ scale: scaleAnim }],
          }}
        >
          <Ionicons name="chevron-back" size={26} color="#fff" />
        </Animated.View>
      </TouchableWithoutFeedback>

      {/* ⭐ EN ÜSTE TAŞINAN BAŞLIK ⭐ */}
      <Text
        style={{
          fontSize: 26,
          fontWeight: "800",
          textAlign: "center",
          marginTop: 80,
          marginBottom: 10,
          color: "#222",
        }}
      >
        {selectedRecipe.title}
      </Text>

      {/* FOTOĞRAF */}
      <View
        style={{
          width: "100%",
          overflow: "hidden",
        }}
      >
        <Image
          source={selectedRecipe.image}
          style={{ width: "100%", height: 230 }}
          resizeMode="cover"
        />
      </View>

      {/* BESİN DEĞERLERİ */}
      <View
        style={{
          backgroundColor: "#f8f9fa",
          margin: 16,
          padding: 16,
          borderRadius: 16,
          elevation: 2,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "700",
            marginBottom: 12,
            textAlign: "center",
          }}
        >
          Besin Değerleri
        </Text>

        <View style={{ alignItems: "center", marginBottom: 12 }}>
          <Text style={{ fontSize: 28, fontWeight: "800" }}>
            {selectedRecipe.calories}
          </Text>
          <Text style={{ fontSize: 14, opacity: 0.6 }}>Kalori</Text>
        </View>

        <View style={{ flexDirection: "row", justifyContent: "space-around" }}>
          {[ 
            { label: "Protein", value: selectedRecipe.protein, total: 100, color: "#FF4D4D" },
            { label: "Karbonhidrat", value: selectedRecipe.carb, total: 150, color: "#4D9EFF" },
            { label: "Yağ", value: selectedRecipe.fat, total: 60, color: "#FFD93D" },
          ].map((m, index) => {
            const size = 70;
            const strokeWidth = 7;
            const radius = (size - strokeWidth) / 2;
            const circumference = 2 * Math.PI * radius;
            const progress = (m.value / m.total) * circumference;

            return (
              <View key={index} style={{ alignItems: "center" }}>
                <Svg width={size} height={size}>
                  <Circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke="#e5e7eb"
                    strokeWidth={strokeWidth}
                    fill="none"
                  />
                  <Circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke={m.color}
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${progress}, ${circumference}`}
                    strokeLinecap="round"
                    rotation="-90"
                    origin={`${size / 2}, ${size / 2}`}
                    fill="none"
                  />
                </Svg>

                <Text style={{ marginTop: 4, fontWeight: "700", fontSize: 14 }}>
                  {m.value}g
                </Text>
                <Text style={{ fontSize: 11, opacity: 0.6 }}>{m.label}</Text>
              </View>
            );
          })}
        </View>

        <View style={{ alignItems: "center", marginTop: 12 }}>
          <Text style={{ fontSize: 14, opacity: 0.7 }}>Porsiyon</Text>
          <Text style={{ fontSize: 18, fontWeight: "700" }}>
            {selectedRecipe.portion}
          </Text>
        </View>
      </View>

      {/* MALZEMELER */}
      <Text
        style={{
          fontSize: 20,
          fontWeight: "700",
          marginLeft: 16,
        }}
      >
        Malzemeler
      </Text>

      <View style={{ paddingHorizontal: 16, marginTop: 6 }}>
        {selectedRecipe.ingredients.map((item, index) => (
          <Text key={index} style={{ fontSize: 15, marginBottom: 2 }}>
            • {item}
          </Text>
        ))}
      </View>

      {/* YAPILIŞ */}
      <Text
        style={{
          fontSize: 20,
          fontWeight: "700",
          marginTop: 14,
          marginLeft: 16,
        }}
      >
        Yapılışı
      </Text>

      <View style={{ paddingHorizontal: 16, marginTop: 6 }}>
        {selectedRecipe.steps.map((step, index) => (
          <Text
            key={index}
            style={{
              fontSize: 15,
              marginBottom: 6,
              lineHeight: 22,
              color: "#444",
            }}
          >
            • {step}
          </Text>
        ))}
      </View>

      <View style={{ height: 20 }} />
    </ScrollView>
  );
}