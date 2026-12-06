import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Image from "@/components/UI/Image";

import IconImage from "@/assets/icons/logo.png";

import { COLORS } from "@/themes/colors";

const MainHeader = () => {
  return (
    <View className="px-4 pb-4">
      <View className="flex-row items-center justify-between">
        <Image source={IconImage as number} className="h-[20px] w-[88px]" />
        <Ionicons name="sparkles" size={24} color={COLORS["primary"]} />
      </View>
    </View>
  );
};

export default MainHeader;
