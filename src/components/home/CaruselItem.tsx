import { useRef } from "react";

import { View } from "react-native";
import { useSharedValue } from "react-native-reanimated";
import {
  Carousel,
  CarouselRef,
  Pagination,
} from "react-native-reanimated-carousel";

import Image from "@/components/UI/Image";

type Props = {
  property: TProperty;
};

const CarouselItem = ({ property }: Props) => {
  const progressValue = useSharedValue(0);

  const caruselRef = useRef<CarouselRef>(null);

  const paginationHandler = (index: number) => {
    if (caruselRef.current) {
      caruselRef.current.scrollTo({
        index,
        animated: true,
      });
    }
  };

  return (
    <View>
      <Carousel
        ref={caruselRef}
        style={{ width: "100%", height: 300 }}
        data={property.images}
        loop={true}
        overscrollEnabled={false}
        onConfigurePanGesture={(gesture) => {
          gesture.activeOffsetX([-5, 5]);
          gesture.failOffsetY([-5, 5]);
        }}
        progress={progressValue}
        renderItem={({ item }) => (
          <View className="mx-1">
            <Image
              source={{ uri: item }}
              className="h-full w-full rounded-2xl"
            />
          </View>
        )}
      />
      <View className="absolute bottom-4 left-0 right-0 items-center">
        <Pagination
          count={property.images.length}
          progress={progressValue}
          dotStyle={{
            width: 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: "grey",
          }}
          activeDotStyle={{
            width: 16,
            backgroundColor: "white",
          }}
          containerStyle={{
            gap: 5,
            paddingVertical: 8,
          }}
          onPress={paginationHandler}
        />
      </View>
    </View>
  );
};

export default CarouselItem;
