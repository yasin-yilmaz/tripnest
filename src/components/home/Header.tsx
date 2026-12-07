import { router } from "expo-router";
import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Text from "@/components/UI/Text";

type Props = {
  title: string;
  headerAction?: {
    name: keyof typeof Ionicons.glyphMap;
    onPress: () => void;
  };
};

const Header = ({ title, headerAction }: Props) => {
  const goBackHandler = () => {
    router.back();
  };

  return (
    <View className="mb-4 flex-row items-center justify-between px-2">
      <View className="flex-row items-center justify-center gap-2">
        <Pressable onPress={goBackHandler}>
          <Ionicons name="arrow-back" size={24} />
        </Pressable>
        <Text variant="subtitle" className="text-center">
          {title}
        </Text>
      </View>
      {headerAction && (
        <Pressable onPress={headerAction.onPress}>
          <Ionicons name={headerAction.name} size={24} />
        </Pressable>
      )}
    </View>
  );
};

export default Header;
