import { useState } from "react";

import { format } from "date-fns";
import { router } from "expo-router";
import { SquircleButton, SquircleView } from "expo-squircle-view";
import { ActivityIndicator, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { toast } from "sonner-native";
import { Ionicons } from "@expo/vector-icons";
import { useStripe } from "@stripe/stripe-react-native";

import Header from "@/components/home/Header";
import Container from "@/components/UI/Container";
import ImageWithSquircle from "@/components/UI/ImageWithSquircle";
import Text from "@/components/UI/Text";

import { apiClient } from "@/api/apiClient";

import useCartStore from "@/store/useCart";
import { COLORS } from "@/themes/colors";

type BookingRequest = {
  property_id: string;
  check_in: string | Date;
  check_out: string | Date;
  guest_count: number;
  special_requests: string;
};

type BookingResponse = {
  message: string;
  booking_id: string;
  clientSecret: string;
  ephemeralKey: string;
  customerId: string;
  paymentIntent: string;
};

const formatedDate = (date: Date) => {
  return format(date, "yyyy-MM-dd'T'HH:mm:ss'Z'");
};

const CheckoutScreen = () => {
  const item = useCartStore((state) => state.item);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);

  const { initPaymentSheet, presentPaymentSheet } = useStripe();

  const { bottom } = useSafeAreaInsets();

  const [isLoading, setIsLoading] = useState(false);

  const submitHandler = async () => {
    if (!item) return;
    setIsLoading(true);
    try {
      const bookingData: BookingRequest = {
        property_id: item.product,
        check_in: formatedDate(item.startDate as Date),
        check_out: formatedDate(item.endDate as Date),
        guest_count: 1,
        special_requests: "",
      };

      const response = await apiClient.post<BookingResponse>(
        "/bookings",
        bookingData,
      );

      const { error: initPaymentSheetError } = await initPaymentSheet({
        merchantDisplayName: "yasin yılmaz",
        customerId: response.data.customerId,
        customerEphemeralKeySecret: response.data.ephemeralKey,
        paymentIntentClientSecret: response.data.paymentIntent,
        allowsDelayedPaymentMethods: true,
        returnURL: "rnholidia://checkout",
      });

      if (initPaymentSheetError) {
        console.log("error", initPaymentSheetError);
      }

      const { error: presentPaymentSheetError } = await presentPaymentSheet();

      if (presentPaymentSheetError) {
        console.log("error", presentPaymentSheetError);
      } else {
        console.log("payment success");
        toast.success("Payment Success");
        router.push("/payment-successful");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!item)
    return (
      <View className="flex-row items-center justify-center">
        <Text variant="body" className="text-center">
          Cart is Empty
        </Text>
      </View>
    );

  // console.log(item);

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
        onPress={submitHandler}
      >
        {isLoading ? (
          <ActivityIndicator />
        ) : (
          <Text variant="button" className="text-center">
            Confirm and Pay
          </Text>
        )}
      </SquircleButton>
    </Container>
  );
};

export default CheckoutScreen;
