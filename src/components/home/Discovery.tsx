import { BlurView } from "expo-blur";
import { SquircleView } from "expo-squircle-view";
import { FlatList, Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Text from "@/components/UI/Text";

import ImageWithSquircle from "../UI/ImageWithSquircle";

type Props = {
  properties: TProperty[];
};

const Discovery = ({ properties }: Props) => {
  return (
    <FlatList
      data={properties}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <SquircleView
          cornerSmoothing={100}
          preserveSmoothing={true}
          style={{
            marginHorizontal: 16,
          }}
        >
          <ImageWithSquircle image={item.images[1]} width={196} height={224} />
          <SquircleView
            cornerSmoothing={100}
            preserveSmoothing={true}
            borderRadius={24}
            style={{
              position: "absolute",
              bottom: 16,
              left: 24,
              right: 24,
              overflow: "hidden",
            }}
          >
            <BlurView intensity={40} tint="dark">
              <Pressable className="flex-row items-center justify-between p-4 ">
                <View>
                  <Text variant="caption" className="text-white">
                    {item.name}
                  </Text>
                  <Text variant="caption" className="text-white">
                    from ${item.price_per_night}
                  </Text>
                </View>
                <Ionicons
                  name="arrow-forward-outline"
                  size={16}
                  color="white"
                />
              </Pressable>
            </BlurView>
          </SquircleView>
        </SquircleView>
      )}
    />
  );
};

export default Discovery;
