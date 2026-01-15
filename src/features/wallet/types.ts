export type TransactionType = "DEPOSIT" | "INVEST";

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  date: Date | string;
}
