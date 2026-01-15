import { StyleSheet } from "react-native";
import { colors } from "@/constants/colors";
import { theme } from "@/theme";
import { moderateScale } from "@/utils/scaling";

export const styles = StyleSheet.create({
  transactionCard: {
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
  transactionContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  transactionLeft: {
    flex: 1,
  },
  transactionType: {
    fontFamily: theme.fonts.semiBold,
    fontSize: theme.typography.bodyMedium,
    color: colors.title,
    marginBottom: theme.spacing.xs,
  },
  transactionDate: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.typography.bodyExtraSmall,
    color: colors.subtitle,
  },
  transactionAmount: {
    fontFamily: theme.fonts.bold,
    fontSize: theme.typography.bodyMedium,
  },
  depositAmount: {
    color: colors.primary,
  },
  investAmount: {
    color: colors.red,
  },
});
