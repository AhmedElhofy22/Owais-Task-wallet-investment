import React, { FC } from "react";
import { ScrollView, View } from "react-native";
import { styles } from "./Container.styles";
import { ContainerProps } from "./Container.type";

const Container: FC<ContainerProps> = ({
  children,
  style,
  scrollEnabled,
  scrollViewProps,
  contentContainerStyle,
  noPadding,
}) => {
  if (scrollEnabled) {
    return (
      <View style={styles.fullFlex}>
        <ScrollView
          style={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.contentContainer,
            noPadding && styles.noPadding,
            contentContainerStyle,
          ]}
          {...scrollViewProps}
        >
          {children}
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={[styles.container, noPadding && styles.noPadding, style]}>
      {children}
    </View>
  );
};

export default Container;
