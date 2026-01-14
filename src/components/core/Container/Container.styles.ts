import { StyleSheet } from "react-native";
import { theme } from "@/theme";

export const styles = StyleSheet.create({
  fullFlex: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: theme.spacing.l,
  },
  scrollContainer: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    padding: theme.spacing.l,
    paddingBottom: theme.spacing.xl,
  },
  noPadding: {
    padding: 0,
  },
});
