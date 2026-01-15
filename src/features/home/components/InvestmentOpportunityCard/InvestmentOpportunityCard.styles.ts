import { StyleSheet } from "react-native";
import { colors } from "@/constants/colors";
import { theme } from "@/theme";

export const styles = StyleSheet.create({
  opportunityCard: {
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
  opportunityContent: {
    flex: 1,
  },
  opportunityName: {
    fontFamily: theme.fonts.semiBold,
    fontSize: theme.typography.bodyMedium,
    color: colors.title,
    marginBottom: theme.spacing.xs,
  },
  opportunityDetails: {
    fontFamily: theme.fonts.regular,
    fontSize: theme.typography.bodySmall,
    color: colors.subtitle,
  },
});
