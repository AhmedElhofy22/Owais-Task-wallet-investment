import React from "react";
import { View, Text } from "react-native";
import { InvestmentOpportunity } from "@/interfaces/navigation";
import InvestmentOpportunityCard from "../InvestmentOpportunityCard";
import { styles } from "./InvestmentOpportunitiesList.styles";

interface InvestmentOpportunitiesListProps {
  opportunities: InvestmentOpportunity[];
  onOpportunityPress: (opportunity: InvestmentOpportunity) => void;
}

const InvestmentOpportunitiesList: React.FC<
  InvestmentOpportunitiesListProps
> = ({ opportunities, onOpportunityPress }) => {
  return (
    <View style={styles.opportunitiesContainer}>
      <Text style={styles.sectionTitle}>Investment Opportunities</Text>
      {opportunities.map((opportunity) => (
        <InvestmentOpportunityCard
          key={opportunity.id}
          opportunity={opportunity}
          onPress={onOpportunityPress}
        />
      ))}
    </View>
  );
};

export default InvestmentOpportunitiesList;

