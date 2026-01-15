import { StyleSheet } from "react-native";
import { colors } from "@/constants/colors";
import { isIos } from "@/utils";
import { theme } from "@/theme";
import { scale } from "@/utils/scaling";

export const styles = StyleSheet.create({
  header: {
    height: scale(isIos ? 130 : 100),
    width: "100%",
    borderBottomLeftRadius: theme.spacing.l,
    borderBottomRightRadius: theme.spacing.l,
    flexDirection: "row",
    paddingTop: scale(isIos ? 75 : 45),
    paddingHorizontal: theme.spacing.xl,
  },
  arrow: {
    position: "absolute",
    left: scale(20),
    top: scale(isIos ? 75 : 45),
  },
  title: {
    flex: 1,
    color: colors.white,
    textAlign: "center",
    fontFamily: theme.fonts.regular,
    fontSize: theme.typography.h3,
  },
});
