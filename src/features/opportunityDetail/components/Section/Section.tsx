import React, { FC, ReactNode } from "react";
import { View, Text } from "react-native";
import { styles } from "./Section.styles";

export interface SectionProps {
  title: string;
  children: ReactNode;
}

const Section: FC<SectionProps> = ({ title, children }) => {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
};

export default Section;

