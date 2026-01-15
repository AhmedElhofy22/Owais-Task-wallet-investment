import { StyleSheet } from "react-native";
import { colors } from "@/constants/colors";
import { theme } from "@/theme";
import { scale, verticalScale } from "@/utils/scaling";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderRadius: theme.radius.m,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  largeBtn: {
    width: "100%",
    height: verticalScale(60),
  },
  smallBtn: {
    width: scale(133),
    height: verticalScale(50),
  },
  xtraSmallBtn: {
    width: scale(140),
    height: verticalScale(35),
  },
  secondaryContainer: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  tertiaryContainer: {
    backgroundColor: colors.secondary,
  },
  text: {
    color: colors.white,
    fontFamily: theme.fonts.regular,
    fontSize: theme.typography.bodyMedium,
  },
  secondaryText: {
    color: colors.title,
  },
  loading: {
    marginLeft: scale(15),
  },
  disabledLoading: {
    opacity: 0.7,
  },
});
