import { StyleSheet } from "react-native";
import { colors } from "@/constants/colors";
import { theme } from "@/theme";
import { moderateScale, scale } from "@/utils/scaling";

export const styles = StyleSheet.create({
  linearGradient: {
    position: "absolute",
    width: "100%",
    height: scale(260),
    borderBottomLeftRadius: theme.spacing.l,
    borderBottomRightRadius: theme.spacing.l,
  },
  logo: {
    position: "absolute",
    width: scale(170),
    height: scale(170),
    right: 0,
    top: scale(35),
  },
  welcomeContainer: {
    marginTop: scale(110),
    paddingHorizontal: scale(15),
  },
  welcome: {
    fontFamily: theme.fonts.bold,
    fontSize: moderateScale(20),
    color: colors.white,
    marginBottom: scale(6),
  },
  fileNo: {
    fontFamily: theme.fonts.regular,
    fontSize: moderateScale(14),
    color: colors.white,
  },
  separator: {
    height: 1,
    backgroundColor: colors.border,
    marginHorizontal: scale(15),
    marginBottom: scale(20),
  },
});
