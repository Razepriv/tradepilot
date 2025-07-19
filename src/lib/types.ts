export type Strategy = {
  name: string;
  type: 'Forex' | 'Crypto';
  description: string;
  successRate: number;
  pnl: number;
  riskRewardRatio: string;
};

export type EquityData = {
  date: string;
  equity: number;
};
