import { useState } from "react";

import { SquircleButton } from "expo-squircle-view";
import { TextInput, View } from "react-native";

import Header from "@/components/home/Header";
import Container from "@/components/UI/Container";
import Image from "@/components/UI/Image";
import Text from "@/components/UI/Text";

import Logo from "@/assets/icons/logo.png";

import { COLORS } from "@/themes/colors";

const SignupScreen = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <Container>
      <Header title="Sign Up" />
      <View className="mx-4 flex-1 ">
        <View className="mb-16 mt-24 items-center justify-center gap-4">
          <Image source={Logo as number} style={{ height: 40, width: 175 }} />
          <Text variant="subtitle-primary" className="text-center">
            Lets start here
          </Text>
        </View>

        <View className="gap-8">
          <TextInput
            className="rounded-xl bg-gray-200 px-4 py-5 text-xl"
            placeholder="Name"
            value={name}
            onChangeText={setName}
            textContentType="name"
          />
          <TextInput
            className="rounded-xl bg-gray-200 px-4 py-5 text-xl"
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            textContentType="emailAddress"
          />
          <TextInput
            className="rounded-xl bg-gray-200 px-4 py-5 text-xl"
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            textContentType="password"
            autoCapitalize="none"
          />
        </View>
        <SquircleButton
          preserveSmoothing
          cornerSmoothing={100}
          borderRadius={16}
          style={{
            backgroundColor: COLORS["primary"],
            marginTop: "auto",
            paddingVertical: 16,
          }}
        >
          <Text variant="button" className="text-center">
            Sign Up
          </Text>
        </SquircleButton>
      </View>
    </Container>
  );
};

export default SignupScreen;
