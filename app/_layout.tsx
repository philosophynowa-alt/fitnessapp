// app/_layout.tsx
import { Ionicons } from "@expo/vector-icons";
import * as NavigationBar from "expo-navigation-bar";
import { Stack, usePathname, useRouter } from "expo-router";
import * as SystemUI from "expo-system-ui";
import React, { useEffect, useMemo } from "react";
import {
  Platform,
  SafeAreaView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";

type NavItem = {
  name: string;
  icon: string;
  path: string;
};

// 📌 Günün saatine kalan saniye
function getSecondsUntil(hour: number, minute: number) {
  const now = new Date();
  const target = new Date();

  target.setHours(hour);
  target.setMinutes(minute);
  target.setSeconds(0);

  if (target <= now) target.setDate(target.getDate() + 1);

  return Math.floor((target.getTime() - now.getTime()) / 1000);
}

export default function Layout() {
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  // ⭐ Bildirim sistemi
  useEffect(() => {
    const setupNotifications = async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== "granted") return;

      const storedEnabled = await AsyncStorage.getItem("notificationsEnabled");

      if (storedEnabled === "false") {
        await Notifications.cancelAllScheduledNotificationsAsync();
        return;
      }

      await Notifications.cancelAllScheduledNotificationsAsync();

      // 💧 Su içme — 13:00
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "💧 Su İçme Vakti!",
          body: "Bugünkü su hedefini tamamlamayı unutma!",
        },
        trigger: {
          seconds: getSecondsUntil(13, 0),
          repeats: true,
        } as any,
      });

      // 🚭 Sigara — 20:00
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "🚭 Kendine bir nefes molası ver",
          body: "Kendine bakmayı unutma. Bir nefes molası ver, sigarasız.",
        },
        trigger: {
          seconds: getSecondsUntil(20, 0),
          repeats: true,
        } as any,
      });
    };

    setupNotifications();
  }, []);

  useEffect(() => {
    const setNormalNavBar = async () => {
      if (Platform.OS === "android") {
        await SystemUI.setBackgroundColorAsync("#000000");
        await NavigationBar.setVisibilityAsync("visible");
        await NavigationBar.setBehaviorAsync("inset-swipe");
        await NavigationBar.setBackgroundColorAsync("#000000");
      }
    };
    setNormalNavBar();
  }, [pathname]);

  const navItems = useMemo(
    () => [
      { name: "Ana", icon: "home", path: "/" },
      { name: "Antrenman", icon: "barbell", path: "/workout" },
      { name: "Besin", icon: "fast-food", path: "/foods" },
      { name: "Profil", icon: "person", path: "/profile" },
    ],
    []
  );

  const bottomOffset = Platform.OS === "android" ? insets.bottom : 0;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#0e0e0e" }}>
        <StatusBar hidden translucent />

        <View style={{ flex: 1 }}>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="profile" />
            <Stack.Screen name="workout" />
            <Stack.Screen name="foods" />
            <Stack.Screen name="workoutDetail" />
          </Stack>
        </View>

        {/* Alt Menü */}
        <View
          style={{
            position: "absolute",
            bottom: bottomOffset + 1,
            left: 0,
            right: 0,
            height: 68,
            flexDirection: "row",
            justifyContent: "space-around",
            alignItems: "center",

            // ✔ İnce çizgi artık beyaz
            borderTopWidth: 0.3,
            borderTopColor: "rgba(255,255,255,0.50)",
          }}
        >
          {navItems.map((item) => {
            const active = pathname === item.path;

            return (
              <TouchableOpacity
                key={item.path}
                onPress={() => pathname !== item.path && router.push(item.path as any)}
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  paddingVertical: 6,
                  width: 70,
                }}
              >
                <Ionicons
                  name={item.icon as any}
                  size={26}
                  color={active ? "#00E676" : "#ffffff"}
                />
                {active && (
                  <View
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: 3,
                      backgroundColor: "#00E676",
                      marginTop: 3,
                    }}
                  />
                )}
                <Text
                  style={{
                    marginTop: 4,
                    fontSize: 12,
                    color: active ? "#00E676" : "#ffffff",
                    fontWeight: active ? "600" : "400",
                  }}
                >
                  {item.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}