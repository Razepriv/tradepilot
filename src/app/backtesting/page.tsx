import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { History } from "lucide-react";

export default function BacktestingPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Backtesting Module</h1>
        <p className="text-muted-foreground">
          Evaluate trading strategies using historical market data.
        </p>
      </header>
      <Card className="flex flex-col items-center justify-center text-center py-20">
        <CardHeader>
          <div className="mx-auto bg-muted rounded-full p-4 w-fit">
            <History className="h-12 w-12 text-muted-foreground" />
          </div>
          <CardTitle className="mt-4">Coming Soon</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground max-w-md">
            Our advanced backtesting engine is under development. Soon you'll be able to test your strategies with years of historical data, run Monte Carlo simulations, and optimize for performance.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
