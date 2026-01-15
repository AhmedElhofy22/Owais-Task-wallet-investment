import React from "react";
import { View, Text, Alert } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "@/interfaces/navigation";
import Container from "@/components/core/Container/Container";
import Button from "@/components/core/Button/Button";
import { formatCurrency } from "@/utils";
import { useWalletStore } from "@/store/useWalletStore";
import DetailRow from "./components/DetailRow";
import DetailsCard from "./components/DetailsCard";
import Section from "./components/Section";
import DescriptionText from "./components/DescriptionText";
import { styles } from "./OpportunityFeature.styles";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type OpportunityDetailRouteProp = RouteProp<
  RootStackParamList,
  "OpportunityDetail"
>;

const OpportunityFeature = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<OpportunityDetailRouteProp>();
  const { opportunity } = route.params;
  const invest = useWalletStore((state) => state.invest);

  const handleInvest = () => {
    const investmentAmount = opportunity.minimumInvestment;
    const result = invest(investmentAmount);

    if (result.success) {
      navigation.goBack();
    } else {
      Alert.alert(
        "Insufficient Balance",
        result.error ||
          "You do not have sufficient balance to make this investment.",
        [{ text: "OK" }]
      );
    }
  };

  return (
    <>
      <Container scrollEnabled>
        <View style={styles.content}>
          <Text style={styles.opportunityName}>{opportunity.name}</Text>

          <Section title="Description">
            <DescriptionText text={opportunity.description} />
          </Section>

          <DetailsCard>
            <DetailRow
              label="Expected Return"
              value={`${opportunity.expectedReturn}%`}
            />
            <DetailRow
              label="Duration"
              value={`${opportunity.durationMonths} months`}
            />
            <DetailRow
              label="Minimum Investment"
              value={formatCurrency(opportunity.minimumInvestment)}
              showSeparator={false}
            />
          </DetailsCard>

          <View style={styles.buttonContainer}>
            <Button
              text={`Invest ${formatCurrency(opportunity.minimumInvestment)}`}
              onPress={handleInvest}
              size="lg"
            />
          </View>
        </View>
      </Container>
    </>
  );
};

export default OpportunityFeature;
