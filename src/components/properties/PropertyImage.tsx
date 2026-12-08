import { BlurView } from "expo-blur";
import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Text from "@/components/UI/Text";

import ImageWithSquircle from "../UI/ImageWithSquircle";

type Props = {
  imageURL: string;
  rating: number;
  isFavorite: boolean;
};

const PropertyImage = ({ imageURL, rating, isFavorite }: Props) => {
  return (
    <View className="relative">
      <View className="flex-row items-center justify-center">
        <ImageWithSquircle image={imageURL} width={"100%"} />
      </View>
      <BlurView
        tint="dark"
        style={{
          position: "absolute",
          bottom: 64,
          left: 32,
          padding: 8,
          borderRadius: 16,
          overflow: "hidden",
          justifyContent: "center",
          flexDirection: "row",
          alignItems: "center",
          gap: 8,
        }}
      >
        <Ionicons name="star" size={24} color="#facc15" />
        <Text className="text-center text-white">{rating}</Text>
      </BlurView>
      <BlurView
        tint="dark"
        style={{
          position: "absolute",
          bottom: 64,
          right: 32,
          padding: 8,
          borderRadius: 16,
          overflow: "hidden",
          justifyContent: "center",
          flexDirection: "row",
          alignItems: "center",
          gap: 8,
        }}
      >
        <Ionicons
          name={isFavorite ? "heart" : "heart-outline"}
          size={24}
          color="white"
        />
      </BlurView>
    </View>
  );
};

export default PropertyImage;
