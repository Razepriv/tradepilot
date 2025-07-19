import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EquityChart } from "@/components/dashboard/equity-chart";
import { StrategyCard } from "@/components/dashboard/strategy-card";
import type { Strategy } from "@/lib/types";
import { DollarSign, TrendingUp, Zap } from "lucide-react";

const strategies: Strategy[] = [
  {
    name: "Lightning Multi-Timeframe Scalping",
    type: "Forex",
    description: "Catch quick waves on a surfboard! Scalp with RSI/MACD on M1/M5/M15.",
    successRate: 85,
    pnl: 12543,
    riskRewardRatio: "1:2.5",
  },
  {
    name: "Lightning Supply & Demand Scalping",
    type: "Forex",
    description: "Quick shopping at flash sales! Scalp bounces from S/R zones.",
    successRate: 80,
    pnl: 9876,
    riskRewardRatio: "1:2.2",
  },
  {
    name: "Smart Money Scalping (SMC Speed)",
    type: "Forex",
    description: "Follow the inside track! Scalp retests of 5-min order blocks.",
    successRate: 88,
    pnl: 15234,
    riskRewardRatio: "1:3.1",
  },
  {
    name: "Crypto Momentum Scalping",
    type: "Crypto",
    description: "Ride lightning bolts! Scalp high-volume moves with RSI/MACD.",
    successRate: 75,
    pnl: 21845,
    riskRewardRatio: "1:1.8",
  },
  {
    name: "Crypto Breakout Speed Scalping",
    type: "Crypto",
    description: "Catch rockets at launch! Scalp high-volume breakouts of key levels.",
    successRate: 82,
    pnl: 18432,
    riskRewardRatio: "1:2.8",
  },
  {
    name: "Grid Scalping Micro-Strategy",
    type: "Crypto",
    description: "Set spider webs! Micro-trades in sideways markets.",
    successRate: 90,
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
            <div className="text-2xl font-bold">85%</div>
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
