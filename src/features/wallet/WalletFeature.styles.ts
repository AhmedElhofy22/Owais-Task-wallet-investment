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
  transactionsContainer: {
    paddingHorizontal: theme.spacing.l,
    paddingBottom: theme.spacing.xxl,
  },
  sectionTitle: {
    fontFamily: theme.fonts.bold,
    fontSize: theme.typography.bodyLarge,
    color: colors.title,
    marginBottom: theme.spacing.l,
  },
  loadingState: {
    paddingVertical: theme.spacing.xxxl,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.typography.bodySmall,
    color: colors.subtitle,
    marginTop: theme.spacing.m,
  },
  emptyState: {
    paddingVertical: theme.spacing.xxxl,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyStateText: {
    fontFamily: theme.fonts.bold,
    fontSize: theme.typography.bodyMedium,
    color: colors.title,
    marginBottom: theme.spacing.xs,
  },
  emptyStateSubtext: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.typography.bodySmall,
    color: colors.subtitle,
  },
});
