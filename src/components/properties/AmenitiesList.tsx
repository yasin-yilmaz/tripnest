import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Text from "@/components/UI/Text";

import { COLORS } from "@/themes/colors";

const amenityIcon: Record<TAmenity, keyof typeof Ionicons.glyphMap> = {
  "Air conditioning": "snow",
  "Pet friendly": "paw",
  Kitchen: "restaurant",
  Pool: "water",
  WiFi: "wifi",
  "Free parking": "car",
};

type Props = {
  amenities: string;
};

const AmenitiesList = ({ amenities }: Props) => {
  const allAmenities = amenities.split(", ") as TAmenity[];

  console.log(allAmenities);

  return (
    <View className="flex-row flex-wrap justify-evenly gap-2">
      {allAmenities.map((amenty) => (
        <View
          key={amenty}
          className="flex-1  items-center justify-center gap-2 rounded-2xl bg-white px-2 py-4"
        >
          <Ionicons
            name={amenityIcon[amenty]}
            size={24}
            color={COLORS["primary"]}
          />
          <Text variant="body-primary" className="text-center">
            {amenty}
          </Text>
        </View>
      ))}
    </View>
  );
};

export default AmenitiesList;
