import React from "react";
import { View, Text } from "react-native";
import { Transaction } from "../../types";
import { formatCurrency, formatDate } from "@/utils";
import { styles } from "./TransactionCard.styles";

interface TransactionCardProps {
  transaction: Transaction;
}

const TransactionCard: React.FC<TransactionCardProps> = ({ transaction }) => {
  const isDeposit = transaction.type === "DEPOSIT";

  return (
    <View style={styles.transactionCard}>
      <View style={styles.transactionContent}>
        <View style={styles.transactionLeft}>
          <Text style={styles.transactionType}>{transaction.type}</Text>
          <Text style={styles.transactionDate}>
            {formatDate(transaction.date)}
          </Text>
        </View>
        <Text
          style={[
            styles.transactionAmount,
            isDeposit ? styles.depositAmount : styles.investAmount,
          ]}
        >
          {isDeposit ? "+" : "-"}
          {formatCurrency(transaction.amount)}
        </Text>
      </View>
    </View>
  );
};

export default TransactionCard;

