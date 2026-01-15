import React, { useState, useEffect } from "react";
import { View, Text, ActivityIndicator, FlatList } from "react-native";
import dayjs from "dayjs";
import { colors } from "@/constants/colors";
import Container from "@/components/core/Container/Container";
import BalanceSummary from "@/features/home/components/BalanceSummary";
import TransactionCard from "./components/TransactionCard";
import { useWalletStore } from "@/store/useWalletStore";
import { styles } from "./WalletFeature.styles";
import { Transaction, TransactionType } from "./types";

export type { Transaction, TransactionType };

const WalletFeature = () => {
  const [loading, setLoading] = useState(true);
  const availableBalance = useWalletStore((state) => state.availableBalance);
  const investedBalance = useWalletStore((state) => state.investedBalance);
  const transactions = useWalletStore((state) => state.transactions);

  useEffect(() => {
    const fetchTransactions = async () => {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));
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

    const sortedTransactions = [...transactions].sort((a, b) => {
      const dateA = dayjs(a.date);
      const dateB = dayjs(b.date);
      return dateB.valueOf() - dateA.valueOf();
    });

    if (sortedTransactions.length === 0) {
      return renderEmptyState();
    }

    return (
      <FlatList
        data={sortedTransactions}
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
