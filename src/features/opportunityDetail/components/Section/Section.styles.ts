import { StyleSheet } from "react-native";
import { colors } from "@/constants/colors";
import { theme } from "@/theme";

export const styles = StyleSheet.create({
  section: {
    marginBottom: theme.spacing.xl,
  },
  title: {
    fontFamily: theme.fonts.semiBold,
    fontSize: theme.typography.bodyLarge,
    color: colors.title,
    marginBottom: theme.spacing.m,
  },
});

