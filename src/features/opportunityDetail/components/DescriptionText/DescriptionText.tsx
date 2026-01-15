import React, { FC } from "react";
import { Text } from "react-native";
import { styles } from "./DescriptionText.styles";

export interface DescriptionTextProps {
  text?: string;
  fallback?: string;
}

const DescriptionText: FC<DescriptionTextProps> = ({
  text,
  fallback = "This investment opportunity offers a competitive return rate with a well-structured investment plan. The fund focuses on diversified assets to minimize risk while maximizing returns for investors.",
}) => {
  return <Text style={styles.text}>{text || fallback}</Text>;
};

export default DescriptionText;
