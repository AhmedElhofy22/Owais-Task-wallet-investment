import { StyleSheet } from "react-native";
import { colors } from "@/constants/colors";
import { theme } from "@/theme";

export const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: theme.spacing.m,
  },
  label: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.typography.bodyMedium,
    color: colors.subtitle,
  },
  value: {
    fontFamily: theme.fonts.bold,
    fontSize: theme.typography.bodyLarge,
    color: colors.title,
  },
  separator: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: theme.spacing.xs,
  },
});

