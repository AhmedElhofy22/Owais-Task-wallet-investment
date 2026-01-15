import { create } from "zustand";
import { Transaction } from "@/features/wallet/types";
import dayjs from "dayjs";

interface WalletState {
  availableBalance: number;
  investedBalance: number;
  transactions: Transaction[];
  invest: (amount: number) => { success: boolean; error?: string };
  initializeTransactions: (transactions: Transaction[]) => void;
}

const INITIAL_AVAILABLE_BALANCE = 8000;
const INITIAL_INVESTED_BALANCE = 12000;

const INITIAL_TRANSACTIONS: Transaction[] = [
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

export const useWalletStore = create<WalletState>((set, get) => ({
  availableBalance: INITIAL_AVAILABLE_BALANCE,
  investedBalance: INITIAL_INVESTED_BALANCE,
  transactions: INITIAL_TRANSACTIONS,

  invest: (amount: number) => {
    const { availableBalance } = get();

    // Validate that available balance is sufficient
    if (availableBalance < amount) {
      return {
        success: false,
        error: `Insufficient balance. You need ${amount.toLocaleString(
          "en-US",
          {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }
        )} SAR but only have ${availableBalance.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })} SAR available.`,
      };
    }

    const newTransaction: Transaction = {
      id: `invest-${Date.now()}`,
      type: "INVEST",
      amount,
      date: new Date(),
    };

    set((state) => ({
      availableBalance: state.availableBalance - amount,
      investedBalance: state.investedBalance + amount,
      transactions: [newTransaction, ...state.transactions],
    }));

    return { success: true };
  },

  initializeTransactions: (transactions: Transaction[]) => {
    set({ transactions });
  },
}));
