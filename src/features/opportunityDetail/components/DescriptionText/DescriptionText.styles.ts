import { StyleSheet } from "react-native";
import { colors } from "@/constants/colors";
import { theme } from "@/theme";
import { moderateScale } from "@/utils/scaling";

export const styles = StyleSheet.create({
  text: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.typography.bodyMedium,
    color: colors.subtitle,
    lineHeight: moderateScale(20),
  },
});

