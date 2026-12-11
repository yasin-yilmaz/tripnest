import { BlurView } from "expo-blur";
import { router } from "expo-router";
import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Text from "@/components/UI/Text";
import { useToggleFavorite } from "@/hooks/useToggleFavorite";

import CaruselItem from "./CaruselItem";

type Props = {
  property: TProperty;
};

const Card = ({ property }: Props) => {
  const toggleFavorites = useToggleFavorite();

  const toggleFavoriteHandler = () => {
    toggleFavorites.mutate({
      propertyId: property.id,
      currentFavoriteStatus: property.is_favorite,
    });
  };

  return (
    <View className="border-b border-gray-200 p-4">
      <View className="relative">
        <Pressable
          onPress={() =>
            router.push({
              pathname: "/properties/[id]",
              params: {
                id: property.id,
              },
            })
          }
        >
          <CaruselItem property={property} />
        </Pressable>

        <View className="absolute bottom-8 left-0 right-0 flex-row items-center justify-between px-8">
          <View className="flex-row items-center overflow-hidden rounded-xl">
            <BlurView intensity={50} tint="dark">
              <View className="flex-row items-center gap-2 px-3 py-2">
                <Ionicons name="star" size={20} color="#facc15" />
                <Text className="text-white">5</Text>
              </View>
            </BlurView>
          </View>

          <Pressable hitSlop={8} onPress={toggleFavoriteHandler}>
            <BlurView
              style={{ padding: 4, borderRadius: 19999 }}
              intensity={50}
              tint="light"
            >
              <Ionicons
                name={property.is_favorite ? "heart" : "heart-outline"}
                size={24}
                color="white"
              />
            </BlurView>
          </Pressable>
        </View>
      </View>
      <View className="mt-2 px-2">
        <View className="flex-row  justify-between">
          <View>
            <Text variant="subtitle">{property.name}</Text>
            <Text variant="caption" className="text-gray-500">
              {property.amenities}
            </Text>
          </View>

          <View>
            <Text variant="caption">
              {property.country} starts at ${property.price_per_night}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Card;
