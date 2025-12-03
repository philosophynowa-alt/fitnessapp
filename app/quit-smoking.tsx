import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";


// =============================================
// ⭐ CUSTOM GRADIENT PROGRESS BAR (DÜZELTİLMİŞ)
// =============================================
const CustomBar = ({
  progress,
  colors = ["#4C7EFF", "#6A9BFF"] as const,
}: {
  progress: number;
  colors?: readonly [string, string];
}) => {
  return (
    <View
      style={{
        width: 280,
        height: 18,
        backgroundColor: "rgba(255,255,255,0.08)",
        borderRadius: 20,
        overflow: "hidden",
      }}
    >
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{
          width: `${Math.min(progress * 100, 100)}%`,
          height: "100%",
          borderRadius: 20,
          shadowColor: colors[0],
          shadowOpacity: 0.6,
          shadowRadius: 6,
        }}
      />
    </View>
  );
};


// =============================================
//                ANA COMPONENT
// =============================================
export default function QuitSmoking() {
  const router = useRouter();

  const [quitDate, setQuitDate] = useState<Date | null>(null);
  const [days, setDays] = useState<number | null>(null);

  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [goalModalVisible, setGoalModalVisible] = useState<boolean>(false);
  const [lungModalVisible, setLungModalVisible] = useState<boolean>(false);

  const [inputDate, setInputDate] = useState<string>("");
  const [goalAmount, setGoalAmount] = useState<number>(2000);
  const [customGoal, setCustomGoal] = useState<string>("");

  const cigarettePrice = 20;
  const savedMoney = days ? days * cigarettePrice : 0;
  const progressValue = Math.min(savedMoney / goalAmount, 1);
  const lungPercent = days ? Math.min(100, days * 3) : 0;

  useEffect(() => {
    const load = async () => {
      const savedDate = await AsyncStorage.getItem("quit_smoking_date");
      const savedGoal = await AsyncStorage.getItem("saving_goal");

      if (savedGoal) setGoalAmount(Number(savedGoal));

      if (savedDate) {
        const d = new Date(savedDate);
        setQuitDate(d);
        calculateDays(d);
      }
    };
    load();
  }, []);

  const calculateDays = (date: Date) => {
    const now = new Date();
    const diff = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24)
    );
    setDays(diff);
  };

  const normalizeDateString = (str: string) => {
    const digits = str.replace(/\D/g, "");
    if (digits.length < 8) return str;
    return `${digits.slice(0, 2)}-${digits.slice(2, 4)}-${digits.slice(4, 8)}`;
  };

  const onDateChange = (t: string) => {
    const formatted = normalizeDateString(t);
    setInputDate(formatted);
  };

  const saveDate = async () => {
    const parts = inputDate.trim().split("-");
    if (parts.length !== 3) return;

    const [d, m, y] = parts.map(Number);
    if (!d || !m || !y) return;

    const parsed = new Date(y, m - 1, d);
    if (isNaN(parsed.getTime())) return;

    setQuitDate(parsed);
    calculateDays(parsed);

    await AsyncStorage.setItem("quit_smoking_date", parsed.toISOString());
    setModalVisible(false);
  };

  const saveGoal = async (value: number) => {
    setGoalAmount(value);
    await AsyncStorage.setItem("saving_goal", value.toString());
    setGoalModalVisible(false);
  };

  return (
    <LinearGradient colors={["#0B0F19", "#111726"]} style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backButtonText}>←</Text>
      </TouchableOpacity>

      <ScrollView
        style={{ width: "100%" }}
        contentContainerStyle={{ alignItems: "center", paddingTop: 70 }}
      >
        <Text style={styles.title}>Sigara Bırakma Takibi</Text>
        <Text style={styles.subtitle}>Daha sağlıklı bir hayat</Text>

        {/* DATE BOX */}
        <View style={styles.card}>
          {quitDate ? (
            <>
              <Text style={styles.infoLabel}>Bıraktığınız Tarih</Text>
              <Text style={styles.infoValue}>
                {quitDate.toLocaleDateString("tr-TR")}
              </Text>

              <Text style={styles.daysText}>
                {days} Gündür Sigara İçmiyorsunuz
              </Text>

              <TouchableOpacity
                onPress={() => {
                  const d = quitDate;
                  const day = String(d.getDate()).padStart(2, "0");
                  const month = String(d.getMonth() + 1).padStart(2, "0");
                  const year = d.getFullYear();
                  setInputDate(`${day}-${month}-${year}`);
                  setModalVisible(true);
                }}
                style={styles.changeButton}
              >
                <Text style={styles.changeButtonText}>Tarihi Düzenle</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={styles.question}>Bırakma tarihini seçin</Text>
              <TouchableOpacity
                onPress={() => setModalVisible(true)}
                style={styles.startButton}
              >
                <Text style={styles.startButtonText}>Tarih Seç</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* SAVINGS BOX */}
        {quitDate && (
          <View style={styles.graphCard}>
            <Text style={styles.sectionTitle}>Biriken Tasarruf</Text>
            <Text style={styles.graphValue}>{savedMoney}₺</Text>

            <CustomBar
              progress={progressValue}
              colors={["#4C7EFF", "#6FA0FF"] as const}
            />

            <Text style={styles.subInfo}>Hedef: {goalAmount}₺</Text>

            <TouchableOpacity
              style={styles.goalButton}
              onPress={() => setGoalModalVisible(true)}
            >
              <Text style={styles.goalButtonText}>Hedefi Düzenle</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* LUNG BOX */}
        {quitDate && (
          <TouchableOpacity
            style={styles.graphCard}
            onPress={() => setLungModalVisible(true)}
          >
            <Text style={styles.sectionTitle}>Akciğer İyileşmesi</Text>
            <Text style={styles.graphValue}>%{lungPercent}</Text>

            <CustomBar
              progress={lungPercent / 100}
              colors={["#FF8A3D", "#FFB067"] as const}
            />
          </TouchableOpacity>
        )}
      </ScrollView>

      {/* DATE MODAL */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.modalWrapper}
        >
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Tarih Gir (GG-AA-YYYY)</Text>

            <TextInput
              style={styles.input}
              placeholder="15022024"
              placeholderTextColor="#6B7280"
              value={inputDate}
              onChangeText={onDateChange}
              keyboardType="numeric"
            />

            <TouchableOpacity style={styles.saveButton} onPress={saveDate}>
              <Text style={styles.saveButtonText}>Kaydet</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setInputDate("");
                setModalVisible(false);
              }}
              style={{ marginTop: 8 }}
            >
              <Text style={styles.cancelButtonText}>İptal</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* GOAL MODAL */}
      <Modal visible={goalModalVisible} transparent animationType="fade">
        <View style={styles.modalWrapper}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Tasarruf Hedefi Seç</Text>

            {[500, 1000, 2000].map((v) => (
              <TouchableOpacity
                key={v}
                style={styles.goalOption}
                onPress={() => saveGoal(v)}
              >
                <Text style={styles.goalOptionText}>{v}₺</Text>
              </TouchableOpacity>
            ))}

            <TextInput
              style={styles.input}
              placeholder="Özel miktar"
              placeholderTextColor="#6B7280"
              keyboardType="numeric"
              value={customGoal}
              onChangeText={setCustomGoal}
            />

            <TouchableOpacity
              style={styles.saveButton}
              onPress={() => {
                if (customGoal) {
                  saveGoal(Number(customGoal));
                  setCustomGoal("");
                }
              }}
            >
              <Text style={styles.saveButtonText}>Kaydet</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setGoalModalVisible(false)}
              style={{ marginTop: 8 }}
            >
              <Text style={styles.cancelButtonText}>Kapat</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* LUNG MODAL */}
      <Modal visible={lungModalVisible} transparent animationType="fade">
        <View style={styles.modalWrapper}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Akciğer İyileşmesi</Text>

            <Text
              style={{
                color: "#94A3B8",
                marginBottom: 10,
                textAlign: "center",
              }}
            >
              Sigara bırakıldıkça akciğer fonksiyonları hızla toparlanır.
            </Text>

            <Text
              style={{
                color: "#F1F5F9",
                fontSize: 16,
                marginBottom: 10,
              }}
            >
              Toparlanma: %{lungPercent}
            </Text>

            <CustomBar
              progress={lungPercent / 100}
              colors={["#FF8A3D", "#FFB067"] as const}
            />

            <TouchableOpacity
              style={[styles.saveButton, { marginTop: 20 }]}
              onPress={() => setLungModalVisible(false)}
            >
              <Text style={styles.saveButtonText}>Kapat</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center" },
  backButton: { position: "absolute", top: 45, left: 20, zIndex: 50 },
  backButtonText: { color: "#A3B2C9", fontSize: 30 },
  title: { color: "#F1F5F9", fontSize: 30, fontWeight: "800" },
  subtitle: { color: "#94A3B8", fontSize: 15, marginTop: 4, marginBottom: 25 },

  card: {
    width: "90%",
    backgroundColor: "rgba(255,255,255,0.06)",
    padding: 25,
    borderRadius: 18,
    alignItems: "center",
    marginBottom: 25,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },

  graphCard: {
    width: "90%",
    backgroundColor: "rgba(255,255,255,0.05)",
    padding: 25,
    borderRadius: 18,
    alignItems: "center",
    marginBottom: 25,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },

  sectionTitle: {
    color: "#E5E7EB",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },

  infoLabel: { color: "#CBD5E1", fontSize: 16 },
  infoValue: {
    color: "#F1F5F9",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 15,
  },

  daysText: {
    color: "#4C7EFF",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 18,
  },

  graphValue: {
    color: "#F1F5F9",
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 10,
  },

  subInfo: { color: "#94A3B8", marginTop: 6 },

  changeButton: {
    backgroundColor: "#4C7EFF",
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 10,
  },
  changeButtonText: { color: "#fff", fontSize: 15, fontWeight: "600" },

  goalButton: {
    marginTop: 15,
    backgroundColor: "#1E2536",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  goalButtonText: { color: "#fff", fontSize: 14, fontWeight: "600" },

  startButton: {
    backgroundColor: "#1E2533",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  startButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },

  question: { color: "#E2E8F0", fontSize: 16, marginBottom: 15 },

  modalWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.55)",
  },

  modalBox: {
    width: "85%",
    backgroundColor: "#111726",
    padding: 22,
    borderRadius: 16,
    alignItems: "center",
  },

  modalTitle: { color: "#E2E8F0", fontSize: 16, marginBottom: 12 },

  input: {
    width: "100%",
    backgroundColor: "#1C2536",
    padding: 12,
    borderRadius: 10,
    color: "#fff",
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },

  goalOption: {
    width: "100%",
    paddingVertical: 12,
    backgroundColor: "#1C2536",
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
  },

  goalOptionText: { color: "#fff", fontSize: 15, fontWeight: "600" },

  saveButton: {
    backgroundColor: "#4C7EFF",
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 10,
  },
  saveButtonText: { color: "#fff", fontSize: 15, fontWeight: "700" },

  cancelButtonText: { color: "#E2E8F0", fontSize: 15 },
});