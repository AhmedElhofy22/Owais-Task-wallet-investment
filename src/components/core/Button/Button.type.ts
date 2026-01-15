import { StyleProp, ViewStyle } from "react-native";

export interface ButtonProps {
  onPress: () => void;
  text: string;
  disabled?: boolean;
  loading?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  secondary?: boolean;
  tertiary?: boolean;
  size?: "xs" | "sm" | "lg";
}
