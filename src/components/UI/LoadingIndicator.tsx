import { ActivityIndicator, View } from "react-native";

import Container from "@/components/UI/Container";

import { COLORS } from "@/themes/colors";

const LoadingIndicator = () => {
  return (
    <Container>
      <View className="flex flex-1 flex-row items-center justify-center">
        <ActivityIndicator size={"large"} color={COLORS["primary"]} />
      </View>
    </Container>
  );
};

export default LoadingIndicator;
