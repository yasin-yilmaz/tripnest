import React from "react";

import { router } from "expo-router";
import { SquircleButton } from "expo-squircle-view";
import { View } from "react-native";

import Container from "@/components/UI/Container";
import Image from "@/components/UI/Image";
import Text from "@/components/UI/Text";

import Logo from "@/assets/icons/logo.png";

import { COLORS } from "@/themes/colors";

const WelComeScreen = () => {
  return (
    <Container>
      <View className="mx-4 flex-1 items-center justify-center gap-4">
        <Image source={Logo as number} style={{ width: 176, height: 40 }} />
      </View>
      <View className="mx-4">
        <SquircleButton
          preserveSmoothing
          cornerSmoothing={100}
          borderRadius={16}
          backgroundColor={COLORS["primary"]}
          style={{ paddingVertical: 16, width: "100%" }}
          onPress={() => router.push("/signup")}
        >
          <Text variant="button" className="text-center">
            Sign Up for Free
          </Text>
        </SquircleButton>
        <SquircleButton
          style={{ paddingVertical: 16, width: "100%" }}
          onPress={() => router.push("/signin")}
        >
          <Text variant="button" className="text-center text-primary">
            Already signed up? Login
          </Text>
        </SquircleButton>
      </View>
    </Container>
  );
};

export default WelComeScreen;
