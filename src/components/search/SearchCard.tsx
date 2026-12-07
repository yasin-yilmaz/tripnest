import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Text from "@/components/UI/Text";

import ImageWithSquircle from "../UI/ImageWithSquircle";

type Props = {
  property: TProperty;
};

const SearchCard = ({ property }: Props) => {
  return (
    <Pressable className="border-b border-gray-200 p-4">
      <View className="relative">
        <View className="mb-4 overflow-hidden">
          <ImageWithSquircle image={property.images[0]} width={"100%"} />
        </View>
        <View className="absolute right-6 top-6">
          <Ionicons
            name={property.is_favorite ? "heart" : "heart-outline"}
            size={24}
            color="white"
          />
        </View>
      </View>
      <View className="flex-row items-center">
        <Text variant="body">
          {property.name}, {property.country}
        </Text>
      </View>
    </Pressable>
  );
};

export default SearchCard;
