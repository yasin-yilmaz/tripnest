import { BlurView } from "expo-blur";
import { router } from "expo-router";
import { SquircleButton, SquircleView } from "expo-squircle-view";
import { FlatList, Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import ImageWithSquircle from "@/components/UI/ImageWithSquircle";
import Text from "@/components/UI/Text";

type Props = {
  properties: TProperty[];
};

const Discovery = ({ properties }: Props) => {
  return (
    <>
      <SquircleButton
        className="mx-4 mb-4 flex-row items-center "
        backgroundColor="#e8e8e8"
        borderRadius={16}
        cornerSmoothing={100}
        preserveSmoothing
        style={{
          paddingVertical: 16,
          paddingHorizontal: 24,
        }}
        onPress={() => router.navigate("/search")}
      >
        <Ionicons name="search" size={24} color="gray" />
        <View className="mx-4">
          <Text className="text-gray-400">Where to ?</Text>
        </View>
      </SquircleButton>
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
            <ImageWithSquircle
              image={item.images[1]}
              width={196}
              height={224}
            />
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
                <Pressable
                  className="flex-row items-center justify-between p-4"
                  onPress={() =>
                    router.navigate({
                      pathname: "/properties/[id]",
                      params: { id: item.id },
                    })
                  }
                >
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
    </>
  );
};

export default Discovery;
