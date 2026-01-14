import { colors } from "@/constants/colors";
import { DefaultTheme, Theme } from "@react-navigation/native";

export const ROUTES = {
  APP_TABS: "AppTabs" as const,
  HOME: "Home" as const,
  WALLET: "Wallet" as const,
  OPPORTUNITY_DETAIL: "OpportunityDetail" as const,
};

export const navTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.page,
  },
};
