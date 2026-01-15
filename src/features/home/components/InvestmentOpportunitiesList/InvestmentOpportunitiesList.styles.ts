import { StyleSheet } from "react-native";
import { colors } from "@/constants/colors";
import { theme } from "@/theme";

export const styles = StyleSheet.create({
  opportunitiesContainer: {
    paddingHorizontal: theme.spacing.l,
    paddingBottom: theme.spacing.xxl,
  },
  sectionTitle: {
    fontFamily: theme.fonts.bold,
    fontSize: theme.typography.bodyLarge,
    color: colors.title,
    marginBottom: theme.spacing.l,
  },
});
