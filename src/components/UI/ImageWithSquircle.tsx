import React from "react";

import { Image, StyleSheet } from "react-native";
import SquircleView from "react-native-fast-squircle";

type Props = {
  image: string;
  width?: number | string;
  height?: number;
  borderRadius?: number;
};

const ImageWithSquircle = ({
  image,
  borderRadius = 40,
  width = 296,
  height = 280,
}: Props) => {
  return (
    <SquircleView
      cornerSmoothing={0.7}
      style={{
        width,
        height,
        borderRadius,
        overflow: "hidden",
      }}
    >
      <Image
        source={{ uri: image }}
        resizeMode="cover"
        style={StyleSheet.absoluteFill}
      />
    </SquircleView>
  );
};

export default ImageWithSquircle;
