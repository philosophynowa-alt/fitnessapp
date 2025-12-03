import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { MotiView } from "moti";
import React, { useMemo, useState } from "react";
import { FlatList, ImageBackground, ImageSourcePropType, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

// 📌 Local images (placed directly under /assets)
const localImages: Record<string, ImageSourcePropType> = { 
  elma: require("../assets/elma.jpg"), 
  armut: require("../assets/armut.jpg"), 
  muz: require("../assets/muz.jpg"), 
  kayisi: require("../assets/kayisi.jpg"), 
  kivi: require("../assets/kivi.jpg"), 
  cilek: require("../assets/cilek.jpg"), 
  karpuz: require("../assets/karpuz.jpg"), 
  ayva: require("../assets/ayva.jpg"), 
  avokado: require("../assets/avokado.jpg"), 
  avokado_yagi: require("../assets/avokado_yagi.jpg"), 
  beyaz_peynir: require("../assets/beyaz_peynir.jpg"), 
  kasar_peyniri: require("../assets/kasar_peyniri.jpg"), 
  yogurt_yagli: require("../assets/yogurt_yagli.jpg"), 
  sut_yagli: require("../assets/sut_yagli.jpg"), 
  tavuk_gogsu_haslanmis: require("../assets/tavuk_gogsu_haslanmis.jpg"), 
  tavuk_izgara: require("../assets/tavuk_izgara.jpg"), 
  biftek_izgara: require("../assets/biftek_izgara.jpg"), 
  mercimek_kuru: require("../assets/mercimek_kuru.jpg"), 
  nohut: require("../assets/nohut.jpg"), 
  bulgur: require("../assets/bulgur.jpg"), 
  pirinc_haslanmis: require("../assets/pirinc_haslanmis.jpg"), 
  beyaz_ekmek: require("../assets/beyaz_ekmek.jpg"), 
  tam_bugday_ekmegi: require("../assets/tam_bugday_ekmegi.jpg"), 
  badem: require("../assets/badem.jpg"), 
  ceviz: require("../assets/ceviz.jpg"), 
  antep_fistigi: require("../assets/antep_fistigi.jpg"), 
  ay_cekirdegi: require("../assets/ay_cekirdegi.jpg"), 
  patates: require("../assets/patates.jpg"), 
  havuc: require("../assets/havuc.jpg"), 
  kabak: require("../assets/kabak.jpg"), 
  brokoli: require("../assets/brokoli.jpg"), 
  domates: require("../assets/domates.jpg"), 
  mantar: require("../assets/mantar.jpg"), 
  koyun_eti: require("../assets/koyun_eti.jpg"), 
  somon: require("../assets/somon.jpg"), 
  sardalya: require("../assets/sardalya.jpg"), 
  makarna_kuru: require("../assets/makarna_kuru.jpg"), 
  makarna_haslanmis: require("../assets/makarna_haslanmis.jpg"), 
  kuru_incir: require("../assets/kuru_incir.jpg"), 
  kuru_kayisi: require("../assets/kuru_kayisi.jpg"), 
  soya_sutu: require("../assets/soya_sutu.jpg"), 
  patlamis_misir: require("../assets/patlamis_misir.jpg"), 
  cavdar: require("../assets/cavdar.jpg"), 
  yumurta: require("../assets/yumurta.jpg"), 
  hardal_sosu: require("../assets/hardal_sosu.jpg"), 
  pasta: require("../assets/pasta.jpg"), 
  pizza: require("../assets/pizza.jpg"), 
  zeytin: require("../assets/zeytin.jpg"), 
};

const basicFoods = [
  { name: "Elma", calories: "58 kcal", image: localImages.elma },
  { name: "Armut", calories: "56 kcal", image: localImages.armut },
  { name: "Muz", calories: "90 kcal", image: localImages.muz },
  { name: "Kayısı", calories: "48 kcal", image: localImages.kayisi },
  { name: "Kivi", calories: "48 kcal", image: localImages.kivi },
  { name: "Çilek", calories: "32 kcal", image: localImages.cilek },
  { name: "Karpuz", calories: "19 kcal", image: localImages.karpuz },
  { name: "Ayva", calories: "57 kcal", image: localImages.ayva },
  { name: "Avokado", calories: "167 kcal", image: localImages.avokado },
  { name: "Avokado Yağı", calories: "884 kcal", image: localImages.avokado_yagi },
  { name: "Beyaz Peynir (Yağlı)", calories: "275 kcal", image: localImages.beyaz_peynir },
  { name: "Kaşar Peyniri", calories: "413 kcal", image: localImages.kasar_peyniri },
  { name: "Yoğurt (Yağlı)", calories: "95 kcal", image: localImages.yogurt_yagli },
  { name: "Süt (Yağlı)", calories: "68 kcal", image: localImages.sut_yagli },
  { name: "Tavuk Göğsü (Haşlanmış)", calories: "150 kcal", image: localImages.tavuk_gogsu_haslanmis },
  { name: "Tavuk Izgara", calories: "132 kcal", image: localImages.tavuk_izgara },
  { name: "Biftek Izgara", calories: "278 kcal", image: localImages.biftek_izgara },
  { name: "Mercimek (Kuru)", calories: "314 kcal", image: localImages.mercimek_kuru },
  { name: "Nohut", calories: "360 kcal", image: localImages.nohut },
  { name: "Bulgur", calories: "371 kcal", image: localImages.bulgur },
  { name: "Pirinç (Haşlanmış)", calories: "125 kcal", image: localImages.pirinc_haslanmis },
  { name: "Beyaz Ekmek", calories: "238 kcal", image: localImages.beyaz_ekmek },
  { name: "Tam Buğday Ekmeği", calories: "247 kcal", image: localImages.tam_bugday_ekmegi },
  { name: "Badem", calories: "600 kcal", image: localImages.badem },
  { name: "Ceviz", calories: "549 kcal", image: localImages.ceviz },
  { name: "Antep Fıstığı", calories: "562 kcal", image: localImages.antep_fistigi },
  { name: "Ay Çekirdeği", calories: "578 kcal", image: localImages.ay_cekirdegi },
  { name: "Patates", calories: "90 kcal", image: localImages.patates },
  { name: "Havuç", calories: "30 kcal", image: localImages.havuc },
  { name: "Kabak", calories: "17 kcal", image: localImages.kabak },
  { name: "Brokoli", calories: "34 kcal", image: localImages.brokoli },
  { name: "Domates", calories: "18 kcal", image: localImages.domates },
  { name: "Mantar", calories: "22 kcal", image: localImages.mantar },
  { name: "Koyun Eti", calories: "294 kcal", image: localImages.koyun_eti },
  { name: "Somon", calories: "206 kcal", image: localImages.somon },
  { name: "Sardalya", calories: "208 kcal", image: localImages.sardalya },
  { name: "Makarna (Kuru)", calories: "371 kcal", image: localImages.makarna_kuru },
  { name: "Makarna (Haşlanmış)", calories: "131 kcal", image: localImages.makarna_haslanmis },
  { name: "Kuru İncir", calories: "249 kcal", image: localImages.kuru_incir },
  { name: "Kuru Kayısı", calories: "241 kcal", image: localImages.kuru_kayisi },
  { name: "Soya Sütü", calories: "43 kcal", image: localImages.soya_sutu },
  { name: "Patlamış Mısır", calories: "342 kcal", image: localImages.patlamis_misir },
  { name: "Çavdar", calories: "250 kcal", image: localImages.cavdar },
  { name: "Yumurta", calories: "68 kcal", image: localImages.yumurta },
  { name: "Hardal Sosu", calories: "200 kcal", image: localImages.hardal_sosu },
  { name: "Pasta", calories: "300 kcal", image: localImages.pasta },
  { name: "Pizza", calories: "285 kcal", image: localImages.pizza },
  { name: "Zeytin", calories: "115 kcal", image: localImages.zeytin },
];

export default function FoodScreen() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFoods = useMemo(
    () => basicFoods.filter(food => food.name.toLowerCase().includes(searchTerm.trim().toLowerCase())),
    [searchTerm]
  );

  const renderFood = ({ item }: { item: typeof basicFoods[0] }) => (
    <MotiView from={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ type: "timing", duration: 300 }} style={styles.foodItem}>
      <ImageBackground source={item.image} style={styles.foodImage} imageStyle={styles.foodImageStyle}>
        <Text style={styles.foodName}>{item.name}</Text>
        <Text style={styles.foodCalories}>{item.calories}</Text>
      </ImageBackground>
    </MotiView>
  );

  return (
    <LinearGradient colors={["#0f2027", "#203a43", "#2c5364"]} style={styles.gradient}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Ionicons name="chevron-back" size={28} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.title}>Besinler</Text>

      <View style={styles.searchBox}>
        <TextInput
          placeholder="Yiyecek ara..."
          placeholderTextColor="#aaa"
          style={styles.searchInput}
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
      </View>

      <FlatList
        data={filteredFoods}
        keyExtractor={(item) => item.name}
        renderItem={renderFood}
        numColumns={2}
        contentContainerStyle={styles.foodList}
        showsVerticalScrollIndicator={false}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1, paddingTop: 60 },
  backButton: { padding: 15, position: "absolute", top: 40, left: 10, zIndex: 10 },
  title: { fontSize: 28, color: "#fff", fontWeight: "bold", textAlign: "center", marginVertical: 20 },
  searchBox: { marginHorizontal: 20, marginBottom: 20 },
  searchInput: { backgroundColor: "#fff", padding: 10, borderRadius: 10, fontSize: 18 },
  foodList: { paddingHorizontal: 10, paddingBottom: 100 },
  foodItem: { flex: 1, margin: 10, borderRadius: 15, overflow: "hidden" },
  foodImage: { width: "100%", height: 150, justifyContent: "flex-end", padding: 10 },
  foodImageStyle: { borderRadius: 15 },
  foodName: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  foodCalories: { color: "#fff", fontSize: 16 },
});