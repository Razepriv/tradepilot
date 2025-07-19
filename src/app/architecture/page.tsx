import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EquityChart } from "@/components/dashboard/equity-chart";
import { StrategyCard } from "@/components/dashboard/strategy-card";
import type { Strategy } from "@/lib/types";
import { DollarSign, TrendingUp, Zap } from "lucide-react";

const strategies: Strategy[] = [
  {
    name: "Multi-Timeframe Momentum",
    type: "Forex",
    description: "RSI, MACD, Bollinger Bands on H1/M15/H4.",
    successRate: 87,
    pnl: 12543,
    riskRewardRatio: "1:2.5",
  },
  {
    name: "Supply & Demand Zone",
    type: "Forex",
    description: "Price action with volume profile and Fibonacci.",
    successRate: 82,
    pnl: 9876,
    riskRewardRatio: "1:2.2",
  },
  {
    name: "Smart Money Concepts (SMC)",
    type: "Forex",
    description: "Market structure, order blocks, and liquidity.",
    successRate: 90,
    pnl: 15234,
    riskRewardRatio: "1:3.1",
  },
  {
    name: "DCA + Technical Confluence",
    type: "Crypto",
    description: "Automated DCA with RSI, volume, and EMAs.",
    successRate: 78,
    pnl: 21845,
    riskRewardRatio: "1:1.8",
  },
  {
    name: "Breakout & Retest",
    type: "Crypto",
    description: "Key level breakouts with volume confirmation.",
    successRate: 85,
    pnl: 18432,
    riskRewardRatio: "1:2.8",
  },
  {
    name: "Grid Trading with Trend Filter",
    type: "Crypto",
    description: "Adaptive grid with ATR and EMA trend filter.",
    successRate: 83,
    pnl: 11200,
    riskRewardRatio: "1:2.0",
  },
];

export default function ArchitecturePage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Strategy Dashboard</h1>
        <p className="text-muted-foreground">
          Monitor your trading strategies and overall performance.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total P&amp;L</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$89,130</div>
            <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Success Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">84.17%</div>
            <p className="text-xs text-muted-foreground">+2.5% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Strategies</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+6</div>
            <p className="text-xs text-muted-foreground">All systems operational</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Equity Curve</CardTitle>
        </CardHeader>
        <CardContent>
          <EquityChart />
        </CardContent>
      </Card>
      
      <div className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">Strategies</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {strategies.map((strategy) => (
                <StrategyCard key={strategy.name} strategy={strategy} />
            ))}
        </div>
      </div>

    </div>
  );
}
