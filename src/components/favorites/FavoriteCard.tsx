import React from "react";

import { BlurView } from "expo-blur";
import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Image from "@/components/UI/Image";

type Props = {
  favorite: TFavorite;
};

const FavoriteCard = ({ favorite }: Props) => {
  return (
    <View className="flex-1 p-2">
      <Image
        source={{ uri: favorite.images[0] }}
        className="h-full w-full rounded-lg"
      />
      <BlurView
        style={{
          position: "absolute",
          right: 16,
          bottom: 16,
          overflow: "hidden",

          padding: 8,
          borderRadius: 8,
        }}
        tint="light"
      >
        <Ionicons name="heart" size={24} color="white" />
      </BlurView>
    </View>
  );
};

export default FavoriteCard;
