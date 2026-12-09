import React from "react";

import { format } from "date-fns";
import { SquircleButton, SquircleView } from "expo-squircle-view";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import Header from "@/components/home/Header";
import Container from "@/components/UI/Container";
import ImageWithSquircle from "@/components/UI/ImageWithSquircle";
import Text from "@/components/UI/Text";

import useCartStore from "@/store/useCart";
import { COLORS } from "@/themes/colors";

const CheckoutScreen = () => {
  const item = useCartStore((state) => state.item);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);

  const { bottom } = useSafeAreaInsets();

  if (!item)
    return (
      <View className="flex-row items-center justify-center">
        <Text variant="body" className="text-center">
          Cart is Empty
        </Text>
      </View>
    );

  return (
    <Container>
      <ScrollView className="flex-1">
        <View className="px-4">
          <Header title="Checkout" />
          <SquircleView
            cornerSmoothing={100}
            preserveSmoothing
            borderRadius={24}
            backgroundColor="#f3f4f6"
            style={{ flexDirection: "row", overflow: "hidden", padding: 16 }}
          >
            <ImageWithSquircle
              image={item.image}
              width={96}
              height={96}
              borderRadius={24}
            />
            <View className="ml-4 flex-1">
              <Text>Property</Text>
              <Text>{item.name}</Text>
            </View>
          </SquircleView>
          <SquircleView
            cornerSmoothing={100}
            preserveSmoothing
            borderRadius={24}
            backgroundColor="#f3f4f6"
            className="my-4 bg-white"
            style={{ padding: 16, overflow: "hidden" }}
          >
            <Text variant="subtitle">Your Trip</Text>
            <View className="mb-4">
              <Text className="mb-2">Dates</Text>
              <View className="flex-row items-center gap-2">
                <Ionicons name="calendar-outline" size={20} />
                <Text>
                  {format(new Date(item.startDate), "EEE, MMM dd")}
                  {" - "}
                  {format(new Date(item.endDate), "EEE, MMM dd, yyyy")}
                </Text>
                <Text></Text>
              </View>
            </View>
          </SquircleView>
          <SquircleView
            cornerSmoothing={100}
            preserveSmoothing
            borderRadius={24}
            backgroundColor="#f3f4f6"
            style={{ overflow: "hidden", padding: 16 }}
          >
            <Text variant="subtitle">Price Details: </Text>
            <View className="">
              <View className="my-1 flex flex-row items-center justify-between">
                <Text variant="body" className="">
                  ${item.price_per_night} x {item.days} nights
                </Text>
                <Text variant="body" className="text-center">
                  ${getTotalPrice()}
                </Text>
              </View>
              <View className="my-1 flex flex-row items-center justify-between">
                <Text variant="body" className="">
                  Cleaning Fee
                </Text>
                <Text variant="body" className="text-center">
                  FREE
                </Text>
              </View>
              <View className="my-1 flex flex-row items-center justify-between">
                <Text variant="body" className="">
                  Service Fee
                </Text>
                <Text variant="body" className="text-center">
                  FREE
                </Text>
              </View>

              <View className="my-2 h-[1px] bg-gray-200"></View>

              <View className="flex flex-row items-center justify-between">
                <Text variant="body" className="text-center">
                  Total (USD)
                </Text>
                <Text variant="body" className="text-center">
                  ${getTotalPrice().toFixed(2)}
                </Text>
              </View>
            </View>
          </SquircleView>
        </View>
      </ScrollView>
      <SquircleButton
        cornerSmoothing={100}
        preserveSmoothing
        borderRadius={24}
        backgroundColor={COLORS["primary"]}
        style={{
          position: "absolute",
          bottom: bottom + 12,
          left: 0,
          right: 0,
          marginHorizontal: 16,
          paddingVertical: 16,
        }}
      >
        <Text variant="button" className="text-center">
          Confirm and Pay
        </Text>
      </SquircleButton>
    </Container>
  );
};

export default CheckoutScreen;
