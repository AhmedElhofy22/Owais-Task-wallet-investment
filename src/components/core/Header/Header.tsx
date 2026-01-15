import { getHeaderTitle } from "@react-navigation/elements";
import { NativeStackHeaderProps } from "@react-navigation/native-stack";
import React, { FC, ReactNode } from "react";
import { Text } from "react-native";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "@/constants/colors";
import Touchable from "@/components/core/Touchable/Touchable";
import { styles } from "./Header.styles";

interface HeaderProps extends NativeStackHeaderProps {
  children?: ReactNode;
  onBackPress?: () => void;
}

const Header: FC<HeaderProps> = ({
  children,
  navigation,
  options,
  route,
  back,
  onBackPress,
}) => {
  const title = getHeaderTitle(options, route.name);

  const onBack = () => {
    onBackPress ? onBackPress() : navigation.goBack();
  };

  return (
    <>
      <LinearGradient
        colors={colors.primaryGradient}
        style={styles.header}
        start={{ x: 0, y: 0 }}
      >
        {!!title && <Text style={styles.title}>{title}</Text>}

        {back && (
          <Touchable onPress={onBack} style={styles.arrow}>
            <Feather name="arrow-left" size={24} color={colors.white} />
          </Touchable>
        )}
      </LinearGradient>

      {children}
    </>
  );
};

export default Header;
