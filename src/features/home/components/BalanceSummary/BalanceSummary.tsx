import React, { FC } from "react";
import { Text, View } from "react-native";
import { formatCurrency } from "@/utils";
import { styles } from "./BalanceSummary.styles";

export interface BalanceSummaryProps {
  availableBalance: number;
  investedBalance: number;
}

const BalanceSummary: FC<BalanceSummaryProps> = ({
  availableBalance,
  investedBalance,
}) => {
  const totalBalance = availableBalance + investedBalance;

  return (
    <View style={styles.balanceContainer}>
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Available Balance</Text>
        <Text style={styles.balanceAmount}>
          {formatCurrency(availableBalance)}
        </Text>
      </View>
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Invested Balance</Text>
        <Text style={styles.balanceAmount}>
          {formatCurrency(investedBalance)}
        </Text>
      </View>
      <View style={[styles.balanceCard, styles.totalBalanceCard]}>
        <Text style={styles.totalBalanceLabel}>Total Balance</Text>
        <Text style={styles.totalBalanceAmount}>
          {formatCurrency(totalBalance)}
        </Text>
      </View>
    </View>
  );
};

export default BalanceSummary;
