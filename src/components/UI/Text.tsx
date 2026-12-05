import { Text as RNText, View, type TextProps } from "react-native";
import { twMerge } from "tailwind-merge";

const variantStyles = {
  title: "text-2xl font-bold",
  subtitle: "text-xl font-semibold",
  "subtitle-primary": "text-xl font-semibold text-primary",
  body: "text-base",
  "body-primary": "text-base text-primary",
  caption: "text-sm font-medium",
  "caption-primary": "text-sm text-primary font-medium",
  button: "text-xl text-primary font-semibold text-white text-center",
  display: "text-3xl font-bold",
};

type Props = TextProps & {
  className?: string;
  variant?: keyof typeof variantStyles;
};

const Text = ({ className, variant = "body", children, ...props }: Props) => {
  const variantStyle = twMerge(variantStyles[variant], className);

  return (
    <RNText className={variantStyle} {...props}>
      {children}
    </RNText>
  );
};

export default Text;
