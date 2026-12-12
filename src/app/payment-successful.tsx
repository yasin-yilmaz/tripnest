import { router } from "expo-router";
import { SquircleButton } from "expo-squircle-view";
import { MotiView } from "moti";
import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Container from "@/components/UI/Container";
import Text from "@/components/UI/Text";

const PaymentSuccessfulScreen = () => {
  return (
    <Container>
      <View className="flex-1 items-center justify-center p-5">
        <MotiView
          from={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            opacity: {
              type: "timing",
              duration: 500,
            },
            scale: {
              type: "spring",
              damping: 12,
              stiffness: 100,
            },
          }}
        >
          <View className="size-24 items-center justify-center rounded-full bg-green-100">
            <View className="size-20 items-center justify-center rounded-full bg-green-600">
              <Ionicons name="checkmark" size={40} color="white" />
            </View>
          </View>
        </MotiView>

        <Text variant="display" className="my-4 text-center">
          Payment Successful
        </Text>

        <Text variant="body" className="text-center">
          Your booking has been confirmed!
        </Text>
        <View className="mt-8 flex flex-row items-center justify-center">
          <SquircleButton
            backgroundColor={"green"}
            className="w-full"
            cornerSmoothing={100}
            preserveSmoothing
            onPress={() => {
              router.push("/(tabs)/booking");
            }}
            borderRadius={16}
            style={{
              paddingVertical: 16,
            }}
          >
            <Text variant="button" className="text-center">
              View my bookings
            </Text>
          </SquircleButton>
        </View>
      </View>
    </Container>
  );
};

export default PaymentSuccessfulScreen;
