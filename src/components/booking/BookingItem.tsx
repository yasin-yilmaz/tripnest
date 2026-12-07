import { format } from "date-fns";
import { BlurView } from "expo-blur";
import { SquircleView } from "expo-squircle-view";
import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Text from "@/components/UI/Text";

import Image from "../UI/Image";
import CalendarDate from "./CalendarDate";

type Props = {
  booking: TBooking;
};

const BookingItem = ({ booking }: Props) => {
  return (
    <View className="mx-4 flex-row justify-between gap-2">
      <View>
        <CalendarDate date={booking.check_in} />
      </View>
      <SquircleView
        cornerSmoothing={100}
        preserveSmoothing
        borderRadius={24}
        style={{ flex: 1, overflow: "hidden" }}
      >
        <SquircleView
          cornerSmoothing={100}
          preserveSmoothing
          borderRadius={24}
          style={{
            flex: 1,
            overflow: "hidden",
            borderBottomEndRadius: 0,
            borderBottomStartRadius: 0,
          }}
        >
          <View className="h-36 overflow-hidden">
            <Image
              source={{ uri: booking.property.images[0] }}
              className="h-[256px] flex-1"
            />
          </View>
        </SquircleView>
        <SquircleView
          cornerSmoothing={100}
          preserveSmoothing
          borderRadius={24}
          style={{
            padding: 24,
            position: "relative",
            borderTopStartRadius: 0,
            borderTopEndRadius: 0,
          }}
          backgroundColor={"#9ED2DF"}
        >
          <BlurView
            tint="dark"
            intensity={20}
            style={{ position: "absolute", inset: 0 }}
          />
          <View className="flex-row items-center">
            <Ionicons name="location" size={16} color="white" />
            <Text variant="body" className="mx-2 text-center text-white">
              {booking.property.name}, {booking.property.city},{" "}
              {booking.property.country}
            </Text>
          </View>
          <View className="mb-1 mt-2 flex-row justify-between">
            <View className="">
              <Text variant="body" className="text-white">
                Check-in
              </Text>
              <Text variant="body" className="text-white">
                {format(new Date(booking.check_in), "MMM dd, yyyy")}
              </Text>
            </View>
            <View className="">
              <Text variant="body" className="text-white">
                Check-out
              </Text>
              <Text variant="body" className="text-white">
                {format(new Date(booking.check_out), "MMM dd, yyyy")}
              </Text>
            </View>
          </View>
        </SquircleView>
      </SquircleView>
    </View>
  );
};

export default BookingItem;
