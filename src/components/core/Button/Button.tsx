import React, { FC } from "react";
import { ActivityIndicator, Text } from "react-native";
import { colors } from "@/constants/colors";
import Touchable from "@/components/core/Touchable/Touchable";
import { styles } from "./Button.styles";
import { ButtonProps } from "./Button.type";

const Button: FC<ButtonProps> = ({
  onPress,
  text,
  disabled,
  loading,
  containerStyle,
  secondary,
  tertiary,
  size = "lg",
}) => {
  return (
    <Touchable
      disabled={disabled || loading}
      style={[
        styles.container,
        secondary && styles.secondaryContainer,
        tertiary && styles.tertiaryContainer,
        (loading || disabled) && styles.disabledLoading,
        size === "lg" && styles.largeBtn,
        size === "sm" && styles.smallBtn,
        size === "xs" && styles.xtraSmallBtn,
        containerStyle,
      ]}
      onPress={onPress}
    >
      <Text style={[styles.text, secondary && styles.secondaryText]}>
        {text}
      </Text>

      {loading && (
        <ActivityIndicator color={colors.white} style={styles.loading} />
      )}
    </Touchable>
  );
};

export default Button;
