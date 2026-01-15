export type TabParamList = {
  Home: undefined;
  Wallet: undefined;
};

export interface InvestmentOpportunity {
  id: string;
  name: string;
  expectedReturn: number;
  durationMonths: number;
  minimumInvestment: number;
  description?: string;
}

export type RootStackParamList = {
  AppTabs: undefined;
  OpportunityDetail: { opportunity: InvestmentOpportunity };
};
