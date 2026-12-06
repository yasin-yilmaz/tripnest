import { router } from "expo-router";
import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Text from "@/components/UI/Text";

type Props = {
  title: string;
};

const Header = ({ title }: Props) => {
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
    </View>
  );
};

export default Header;
