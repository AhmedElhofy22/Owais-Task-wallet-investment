import React from "react";
import { View, Text } from "react-native";
import { InvestmentOpportunity } from "@/interfaces/navigation";
import Touchable from "@/components/core/Touchable/Touchable";
import { formatCurrency } from "@/utils";
import { styles } from "./InvestmentOpportunityCard.styles";

interface InvestmentOpportunityCardProps {
  opportunity: InvestmentOpportunity;
  onPress: (opportunity: InvestmentOpportunity) => void;
}

const InvestmentOpportunityCard: React.FC<InvestmentOpportunityCardProps> = ({
  opportunity,
  onPress,
}) => {
  return (
    <Touchable
      onPress={() => onPress(opportunity)}
      style={styles.opportunityCard}
    >
      <View style={styles.opportunityContent}>
        <Text style={styles.opportunityName}>{opportunity.name}</Text>
        <Text style={styles.opportunityDetails}>
          {opportunity.expectedReturn}% • {opportunity.durationMonths} months
          • Min {formatCurrency(opportunity.minimumInvestment)}
        </Text>
      </View>
    </Touchable>
  );
};

export default InvestmentOpportunityCard;

