import { StyleSheet } from "react-native";
import { colors } from "@/constants/colors";
import { theme } from "@/theme";

export const styles = StyleSheet.create({
  content: {
    paddingHorizontal: theme.spacing.l,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.xxl,
  },
  opportunityName: {
    fontFamily: theme.fonts.bold,
    fontSize: theme.typography.h2,
    color: colors.title,
    marginBottom: theme.spacing.xl,
  },
  buttonContainer: {
    paddingTop: theme.spacing.l,
  },
});
