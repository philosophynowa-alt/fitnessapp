import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { Animated, Image, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { PanGestureHandler } from "react-native-gesture-handler";

export default function Recipes() {
  const router = useRouter();
  const [selectedTab, setSelectedTab] = useState<"gain" | "lose">("gain");

  const scrollRef = useRef<ScrollView | null>(null);
  const panRef = useRef<PanGestureHandler | null>(null);
  const translateX = new Animated.Value(0);

  // ------------------------------
  // TARİFLER
  // ------------------------------
  const gainRecipes = [
    { title: "Yulaflı Fıstık Ezmesi Bowl", image: require("../assets/recipes/gain1.png"), id: "gain1", ingredients: ["1 su bardağı yulaf", "1 yemek kaşığı fıstık ezmesi", "1 muz", "Çilek"], steps: ["Yulafı hazırlayın", "Meyveleri ekleyin", "Üzerine fıstık ezmesi dökün"], calories: 420, protein: 18, carb: 55, fat: 12, portion: 1 },
    { title: "Protein Smoothie", image: require("../assets/recipes/gain2.png"), id: "gain2", ingredients: ["1 ölçek whey", "1 muz", "300ml süt"], steps: ["Blender'a tüm malzemeleri ekle", "Pürüzsüz olana kadar karıştır"], calories: 350, protein: 32, carb: 40, fat: 4, portion: 1 },
    { title: "Avokadolu Tost", image: require("../assets/recipes/gain3.png"), id: "gain3", ingredients: ["1 avokado", "2 dilim tam buğday ekmek", "Zeytinyağı", "Tuz"], steps: ["Avokadoyu ezin", "Ekmekleri kızartın", "Üzerine sürün"], calories: 310, protein: 9, carb: 29, fat: 18, portion: 1 },
    { title: "Tavuklu Pilav Tabak", image: require("../assets/recipes/gain4.png"), id: "gain4", ingredients: ["150g tavuk", "1 tabak pilav", "Baharat"], steps: ["Tavuğu pişir", "Pilav ile servis et"], calories: 540, protein: 36, carb: 65, fat: 12, portion: 1 },
  ];

  const loseRecipes = [
    { title: "Fit Salata", image: require("../assets/recipes/lose1.png"), id: "lose1", ingredients: ["Marul", "Salatalık", "Tavuk", "Zeytinyağı"], steps: ["Tüm malzemeleri doğra", "Bir kaseye al ve karıştır"], calories: 180, protein: 18, carb: 8, fat: 7, portion: 1 },
    { title: "Detoks Smoothie", image: require("../assets/recipes/lose2.png"), id: "lose2", ingredients: ["Ispanak", "Elma", "Limon", "Su"], steps: ["Blender'a ekle", "Karıştır"], calories: 120, protein: 2, carb: 20, fat: 1, portion: 1 },
    { title: "Light Yoğurt Bowl", image: require("../assets/recipes/lose3.png"), id: "lose3", ingredients: ["Yoğurt", "Yulaf", "Meyve"], steps: ["Hepsini karıştır"], calories: 220, protein: 12, carb: 28, fat: 4, portion: 1 },
    { title: "Sebzeli Fit Tabak", image: require("../assets/recipes/lose4.png"), id: "lose4", ingredients: ["Brokoli", "Havuç", "Tavuk"], steps: ["Sebzeleri haşla", "Tavuğu ekle"], calories: 240, protein: 22, carb: 18, fat: 6, portion: 1 },
  ];

  const shown = selectedTab === "gain" ? gainRecipes : loseRecipes;

  // -------------------------------------------
  // SWIPE
  // -------------------------------------------
  const onSwipe = (event: any) => {
    const { translationX } = event.nativeEvent;
    translateX.setValue(translationX);
  };

  const onSwipeState = (event: any) => {
    const { translationX, state } = event.nativeEvent;
    if (state === 5) {
      if (translationX < -40 && selectedTab === "gain") setSelectedTab("lose");
      if (translationX > 40 && selectedTab === "lose") setSelectedTab("gain");
      Animated.spring(translateX, { toValue: 0, useNativeDriver: true }).start();
    }
  };

  // -------------------------------------------
  // RETURN
  // -------------------------------------------
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#c9d9ff" }}>
      <TouchableOpacity
        onPress={() => router.back()}
        style={{ position: "absolute", top: 24, left: 12, zIndex: 999, padding: 4 }}
      >
        <Ionicons name="arrow-back" size={28} color="#000" />
      </TouchableOpacity>

      <Text style={{ fontSize: 28, fontWeight: "800", textAlign: "center", marginTop: 30, marginBottom: 10, color: "#000" }}>
        Tarifler
      </Text>

      <View style={{ marginHorizontal: 16, backgroundColor: "#eef2ff", borderRadius: 16, padding: 14, marginTop: 10, marginBottom: 10, elevation: 4 }}>
        <View style={{ flexDirection: "row", justifyContent: "center", gap: 12 }}>
          <TouchableOpacity
            onPress={() => setSelectedTab("gain")}
            style={{ paddingHorizontal: 18, paddingVertical: 10, borderRadius: 12, backgroundColor: selectedTab === "gain" ? "#000" : "#dbe3ff" }}
          >
            <Text style={{ color: selectedTab === "gain" ? "#fff" : "#000", fontWeight: "700" }}>Kilo Alma</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setSelectedTab("lose")}
            style={{ paddingHorizontal: 18, paddingVertical: 10, borderRadius: 12, backgroundColor: selectedTab === "lose" ? "#000" : "#dbe3ff" }}
          >
            <Text style={{ color: selectedTab === "lose" ? "#fff" : "#000", fontWeight: "700" }}>Kilo Verme</Text>
          </TouchableOpacity>
        </View>
      </View>

      <PanGestureHandler
        ref={panRef}
        onGestureEvent={onSwipe}
        onHandlerStateChange={onSwipeState}
        simultaneousHandlers={scrollRef}
        activeOffsetX={[-20, 20]}
      >
        <Animated.View style={{ flex: 1 }}>
          <ScrollView ref={scrollRef} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 40 }}>
            <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" }}>
              {shown.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={{ width: "48%", marginBottom: 16 }}
                  onPress={() =>
                    router.push({
                      pathname: "/recipeDetail",
                      params: {
                        index,
                        type: selectedTab,
                        imageName: item.id,
                        title: item.title,
                        ingredients: JSON.stringify(item.ingredients),
                        steps: JSON.stringify(item.steps),
                        calories: item.calories,
                        protein: item.protein,
                        carb: item.carb,
                        fat: item.fat,
                        portion: item.portion,
                      },
                    })
                  }
                >
                  <View style={{ backgroundColor: "#ffffff", borderRadius: 14, overflow: "hidden", elevation: 3 }}>
                    <Image source={item.image} style={{ width: "100%", height: 130 }} resizeMode="cover" />
                    <Text style={{ fontSize: 16, fontWeight: "700", padding: 10 }}>{item.title}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </Animated.View>
      </PanGestureHandler>
    </SafeAreaView>
  );
}