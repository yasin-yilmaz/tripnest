import { Image as ExpoImage, ImageProps as ExpoImageProps } from "expo-image";
import { cssInterop } from "nativewind";

const NativeImage = cssInterop(ExpoImage, {
  className: "style",
});

type Props = ExpoImageProps & {
  className?: string;
};

const Image = ({ ...props }: Props) => {
  return (
    <NativeImage
      placeholder={{
        blurhash: "L6PZfSi_.AyE_3t7t7R**0o#DgR4",
      }}
      contentFit="cover"
      transition={300}
      {...props}
    />
  );
};

export default Image;
