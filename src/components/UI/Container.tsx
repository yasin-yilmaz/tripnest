import { PropsWithChildren } from "react";

import {
  SafeAreaView,
  SafeAreaViewProps,
} from "react-native-safe-area-context";

type Props = PropsWithChildren<SafeAreaViewProps>;

const Container = ({ children, className, ...props }: Props) => {
  return (
    <SafeAreaView className={`flex-1 bg-white ${className ?? ""}`} {...props}>
      {children}
    </SafeAreaView>
  );
};

export default Container;
