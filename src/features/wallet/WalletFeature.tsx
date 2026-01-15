import React, { useState, useEffect } from "react";
import { View, Text, ActivityIndicator, FlatList } from "react-native";
import dayjs from "dayjs";
import { colors } from "@/constants/colors";
import Container from "@/components/core/Container/Container";
import BalanceSummary from "@/features/home/components/BalanceSummary";
import TransactionCard from "./components/TransactionCard";
import { styles } from "./WalletFeature.styles";
import { Transaction, TransactionType } from "./types";

export type { Transaction, TransactionType };

const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: "1",
    type: "DEPOSIT",
    amount: 5000,
    date: dayjs().toDate(),
  },
  {
    id: "2",
    type: "INVEST",
    amount: 3000,
    date: dayjs().subtract(1, "day").toDate(),
  },
  {
    id: "3",
    type: "DEPOSIT",
    amount: 2000,
    date: dayjs().subtract(2, "days").toDate(),
  },
  {
    id: "4",
    type: "INVEST",
    amount: 1500,
    date: dayjs().subtract(3, "days").toDate(),
  },
  {
    id: "5",
    type: "DEPOSIT",
    amount: 10000,
    date: dayjs().subtract(4, "days").toDate(),
  },
];

const WalletFeature = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const availableBalance = 8500.0;
  const investedBalance = 12000.0;

  useEffect(() => {
    const fetchTransactions = async () => {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const sortedTransactions = [...MOCK_TRANSACTIONS].sort((a, b) => {
        const dateA = dayjs(a.date);
        const dateB = dayjs(b.date);
        return dateB.valueOf() - dateA.valueOf();
      });
      setTransactions(sortedTransactions);
      setLoading(false);
    };

    fetchTransactions();
  }, []);

  const renderTransaction = ({ item }: { item: Transaction }) => (
    <TransactionCard transaction={item} />
  );

  const keyExtractor = (item: Transaction) => item.id;

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateText}>No transactions yet</Text>
      <Text style={styles.emptyStateSubtext}>
        Your transaction history will appear here
      </Text>
    </View>
  );

  const renderLoadingState = () => (
    <View style={styles.loadingState}>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text style={styles.loadingText}>Loading transactions...</Text>
    </View>
  );

  const renderTransactionsList = () => {
    if (loading) {
      return renderLoadingState();
    }

    if (transactions.length === 0) {
      return renderEmptyState();
    }

    return (
      <FlatList
        data={transactions}
        renderItem={renderTransaction}
        keyExtractor={keyExtractor}
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
      />
    );
  };

  return (
    <Container noPadding scrollEnabled>
      <BalanceSummary
        availableBalance={availableBalance}
        investedBalance={investedBalance}
      />

      <View style={styles.transactionsContainer}>
        <Text style={styles.sectionTitle}>Transactions</Text>
        {renderTransactionsList()}
      </View>
    </Container>
  );
};

export default WalletFeature;
