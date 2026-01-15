import React from "react";
import { Text, View, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { images } from "@/assets";
import { colors } from "@/constants/colors";
import { ROUTES } from "@/constants/navigation";
import {
  RootStackParamList,
  InvestmentOpportunity,
} from "@/interfaces/navigation";
import Container from "@/components/core/Container/Container";
import BalanceSummary from "@/features/home/components/BalanceSummary";
import InvestmentOpportunitiesList from "./components/InvestmentOpportunitiesList";
import { useWalletStore } from "@/store/useWalletStore";
import { styles } from "./HomeFeature.styles";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const MOCK_OPPORTUNITIES: InvestmentOpportunity[] = [
  {
    id: "1",
    name: "Real Estate Fund A",
    expectedReturn: 12,
    durationMonths: 24,
    minimumInvestment: 1000,
  },
  {
    id: "2",
    name: "Technology Growth Fund",
    expectedReturn: 15,
    durationMonths: 36,
    minimumInvestment: 1000,
  },
  {
    id: "3",
    name: "Sustainable Energy Fund",
    expectedReturn: 10,
    durationMonths: 18,
    minimumInvestment: 1000,
  },
];

const HomeFeature = () => {
  const navigation = useNavigation<NavigationProp>();
  const availableBalance = useWalletStore((state) => state.availableBalance);
  const investedBalance = useWalletStore((state) => state.investedBalance);

  const handleOpportunityPress = (opportunity: InvestmentOpportunity) => {
    navigation.navigate(ROUTES.OPPORTUNITY_DETAIL, { opportunity });
  };

  return (
    <>
      <LinearGradient
        colors={colors.primaryGradient}
        style={styles.linearGradient}
      />
      <Container noPadding scrollEnabled>
        <Image source={images.logo} style={styles.logo} />
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcome}>Welcome to Owais</Text>
        </View>

        <BalanceSummary
          availableBalance={availableBalance}
          investedBalance={investedBalance}
        />

        <InvestmentOpportunitiesList
          opportunities={MOCK_OPPORTUNITIES}
          onOpportunityPress={handleOpportunityPress}
        />
      </Container>
    </>
  );
};

export default HomeFeature;
