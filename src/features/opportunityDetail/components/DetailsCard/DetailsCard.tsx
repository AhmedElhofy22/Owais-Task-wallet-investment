import React, { FC, ReactNode } from "react";
import { View } from "react-native";
import { styles } from "./DetailsCard.styles";

export interface DetailsCardProps {
  children: ReactNode;
}

const DetailsCard: FC<DetailsCardProps> = ({ children }) => {
  return <View style={styles.card}>{children}</View>;
};

export default DetailsCard;
