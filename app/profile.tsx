import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function ProfileScreen() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const storedName = await AsyncStorage.getItem("name");
        const storedAge = await AsyncStorage.getItem("age");
        const storedHeight = await AsyncStorage.getItem("height");
        const storedWeight = await AsyncStorage.getItem("weight");
        const storedPhoto = await AsyncStorage.getItem("photo");
        const storedNot = await AsyncStorage.getItem("notificationsEnabled");

        if (storedName) setName(storedName);
        if (storedAge) setAge(storedAge);
        if (storedHeight) setHeight(storedHeight);
        if (storedWeight) setWeight(storedWeight);
        if (storedPhoto) setPhoto(storedPhoto);
        if (storedNot !== null) setNotificationsEnabled(storedNot === "true");
      } catch (error) {
        console.log("Profil yüklenemedi:", error);
      }
    };
    loadProfile();
  }, []);

  const saveProfile = async () => {
    try {
      await AsyncStorage.setItem("name", name);
      await AsyncStorage.setItem("userName", name);
      await AsyncStorage.setItem("age", age);
      await AsyncStorage.setItem("height", height);
      await AsyncStorage.setItem("weight", weight);
      if (photo) await AsyncStorage.setItem("photo", photo);

      await AsyncStorage.setItem(
        "notificationsEnabled",
        notificationsEnabled.toString()
      );

      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      Alert.alert("Hata", "Bilgiler kaydedilemedi.");
    }
  };

  const pickImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert("İzin Gerekli", "Fotoğraf seçebilmek için galeri izni gerekli.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
      await AsyncStorage.setItem("photo", result.assets[0].uri);
    }
  };

  return (
    <LinearGradient
      colors={["#0f2027", "#203a43", "#2c5364"]}
      style={styles.container}
    >
      {/* SAĞ ÜSTTE ZİL + TOGGLE */}
      <View style={styles.topRight}>
        <Ionicons
          name={notificationsEnabled ? "notifications" : "notifications-off"}
          size={22}
          color="#fff"
        />

        <TouchableOpacity
          onPress={() => setNotificationsEnabled(!notificationsEnabled)}
        >
          <View
            style={[
              styles.toggle,
              notificationsEnabled && styles.toggleOn,
            ]}
          >
            <View
              style={[
                styles.toggleCircle,
                notificationsEnabled && styles.toggleCircleOn,
              ]}
            />
          </View>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={{ alignItems: "center", paddingBottom: 60 }}
      >
        {/* FOTO ORTADA */}
        <TouchableOpacity onPress={pickImage} style={styles.avatarContainer}>
          {photo ? (
            <Image source={{ uri: photo }} style={styles.avatar} />
          ) : (
            <Ionicons name="person-circle-outline" size={120} color="#888" />
          )}
        </TouchableOpacity>

        <View style={styles.infoContainer}>
          <View style={styles.infoCard}>
            <Text style={styles.label}>Ad Soyad</Text>
            <TextInput
              style={styles.input}
              placeholder="Adınızı girin"
              placeholderTextColor="#aaa"
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.label}>Yaş</Text>
            <TextInput
              style={styles.input}
              placeholder="Yaşınız"
              placeholderTextColor="#aaa"
              keyboardType="numeric"
              value={age}
              onChangeText={setAge}
            />
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.label}>Boy (cm)</Text>
            <TextInput
              style={styles.input}
              placeholder="Boyunuzu girin"
              placeholderTextColor="#aaa"
              keyboardType="numeric"
              value={height}
              onChangeText={setHeight}
            />
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.label}>Kilo (kg)</Text>
            <TextInput
              style={styles.input}
              placeholder="Kilonuzu girin"
              placeholderTextColor="#aaa"
              keyboardType="numeric"
              value={weight}
              onChangeText={setWeight}
            />
          </View>

          <Text style={styles.infoNote}>
            Vücut Kitle İndeksiniz için boy, kilo ve yaş bilgileriniz gereklidir.
          </Text>

          <TouchableOpacity style={styles.saveButton} onPress={saveProfile}>
            <LinearGradient
              colors={["#11998e", "#38ef7d"]}
              style={styles.saveGradient}
            >
              <Text style={styles.saveText}>Kaydet</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Başarı mesajı kaydet butonunun altında */}
          {saved && (
            <View style={styles.successBox}>
              <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
              <Text style={styles.successText}>Bilgiler Kaydedildi</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60 },

  topRight: {
    position: "absolute",
    top: 35,
    right: 15,
    zIndex: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  toggle: {
    width: 42,
    height: 22,
    borderRadius: 20,
    backgroundColor: "#555",
    justifyContent: "center",
    padding: 2,
  },
  toggleOn: {
    backgroundColor: "#4CAF50",
  },
  toggleCircle: {
    width: 18,
    height: 18,
    borderRadius: 20,
    backgroundColor: "#ccc",
    transform: [{ translateX: 0 }],
  },
  toggleCircleOn: {
    backgroundColor: "#fff",
    transform: [{ translateX: 20 }],
  },

  avatarContainer: {
    marginTop: 20,
    marginBottom: 20,
    borderRadius: 80,
    overflow: "hidden",
    borderWidth: 3,
    borderColor: "#00b4db",
  },
  avatar: { width: 120, height: 120, borderRadius: 60 },

  infoContainer: { width: "90%", marginTop: 10 },

  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 15,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    backgroundColor: "rgba(255,255,255,0.05)",
  },

  label: { width: 130, color: "#fff", fontSize: 15, fontWeight: "600" },
  input: { flex: 1, color: "#fff", fontSize: 16 },

  saveButton: { marginTop: 25 },
  saveGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 60,
    borderRadius: 30,
  },
  saveText: { color: "#fff", fontSize: 16, fontWeight: "bold" },

  successBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#4CAF50",
    marginTop: 12, // kaydet butonunun altında
    alignSelf: "center",
  },
  successText: { color: "#4CAF50", fontWeight: "bold", marginLeft: 8 },

  infoNote: {
    color: "#aaa",
    fontSize: 13,
    textAlign: "center",
    marginTop: 14,
    opacity: 0.8,
  },
});
