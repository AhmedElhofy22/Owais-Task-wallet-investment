import { StyleSheet } from "react-native";
import { colors } from "@/constants/colors";
import { theme } from "@/theme";

export const styles = StyleSheet.create({
  balanceContainer: {
    paddingHorizontal: theme.spacing.l,
    marginTop: theme.spacing.xl,
    marginBottom: theme.spacing.xxl,
  },
  balanceCard: {
    backgroundColor: colors.white,
    borderRadius: theme.spacing.m,
    padding: theme.spacing.l,
    marginBottom: theme.spacing.m,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  totalBalanceCard: {
    backgroundColor: colors.primary,
  },
  balanceLabel: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.typography.bodySmall,
    color: colors.subtitle,
    marginBottom: theme.spacing.xs,
  },
  balanceAmount: {
    fontFamily: theme.fonts.bold,
    fontSize: theme.typography.h3,
    color: colors.title,
  },
  totalBalanceLabel: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.typography.bodySmall,
    color: colors.white,
    marginBottom: theme.spacing.xs,
    opacity: 0.9,
  },
  totalBalanceAmount: {
    fontFamily: theme.fonts.bold,
    fontSize: theme.typography.h2,
    color: colors.white,
  },
});
