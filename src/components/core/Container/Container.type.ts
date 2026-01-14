import { ReactNode } from "react";
import { ScrollViewProps, StyleProp, ViewStyle } from "react-native";

export interface ContainerProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  scrollEnabled?: boolean;
  contentContainerStyle?: StyleProp<ViewStyle>;
  scrollViewProps?: ScrollViewProps;
  noPadding?: boolean;
}
