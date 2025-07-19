import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LivePriceChart } from "@/components/charts/live-price-chart";

export default function ChartsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Live Trading Charts</h1>
        <p className="text-muted-foreground">
          Real-time price feeds and charting tools for market analysis.
        </p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>BTC/USD</CardTitle>
          <CardDescription>Live price data from integrated exchanges.</CardDescription>
        </CardHeader>
        <CardContent>
          <LivePriceChart />
        </CardContent>
      </Card>
    </div>
  );
}
