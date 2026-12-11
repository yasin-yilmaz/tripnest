import { useCallback, useEffect } from "react";

import { Redirect, SplashScreen, Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import useAuth from "@/auth";

const TabsLayout = () => {
  const { status } = useAuth();

  const hideSplash = useCallback(async () => {
    await SplashScreen.hideAsync();
  }, []);

  useEffect(() => {
    if (status !== "idle") {
      setTimeout(() => {
        hideSplash();
      }, 1000);
    }
  }, [hideSplash, status]);

  if (status === "idle" || status === "signOut") {
    return <Redirect href={"/welcome"} />;
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#2702c2",
        tabBarShowLabel: false,
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="albums" color={color as string} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="favorite"
        options={{
          title: "Favorite",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="heart" color={color as string} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="booking"
        options={{
          title: "Add",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="calendar-clear"
              color={color as string}
              size={size}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" color={color as string} size={size} />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
