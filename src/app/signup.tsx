import { useState } from "react";

import { router } from "expo-router";
import { SquircleButton } from "expo-squircle-view";
import { ActivityIndicator, Platform, TextInput, View } from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import { toast } from "sonner-native";

import Header from "@/components/home/Header";
import Container from "@/components/UI/Container";
import Image from "@/components/UI/Image";
import Text from "@/components/UI/Text";

import Logo from "@/assets/icons/logo.png";

import { apiClient } from "@/api/apiClient";

import useAuth from "@/auth";
import { COLORS } from "@/themes/colors";

const SignupScreen = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const signIn = useAuth((state) => state.signIn);
  const setUser = useAuth((state) => state.setUser);

  const registerHandler = async () => {
    try {
      if (!email || !password || !name) {
        console.log("All fields are required");
        return;
      }
      setIsLoading(true);
      const signUpResponse = await apiClient.post("/users", {
        name,
        email,
        password,
      });
      console.log(signUpResponse.data);
      const loginResponse = await apiClient.post<{
        token: string;
        user: TUser;
      }>("users/login", {
        email,
        password,
      });
      setUser(loginResponse.data.user);
      toast.success("signup success");
      signIn({
        access: loginResponse.data.token,
      });
      setIsLoading(false);
      router.push("/");
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  return (
    <Container>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={4}
      >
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
            onPress={registerHandler}
          >
            {isLoading ? (
              <ActivityIndicator color={"white"} />
            ) : (
              <Text variant="button" className="text-center">
                Sign Up
              </Text>
            )}
          </SquircleButton>
        </View>
      </KeyboardAvoidingView>
    </Container>
  );
};

export default SignupScreen;
