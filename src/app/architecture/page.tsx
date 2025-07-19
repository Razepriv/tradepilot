import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const coreSystems = [
    {
        module: "Correlation Protection",
        language: "JS/Python",
        tech: "NumPy, D3.js, scikit-learn"
    },
    {
        module: "Emotion & Psychology Engine",
        language: "JS",
        tech: "TensorFlow.js, Mouse/Keyboard SDKs"
    },
    {
        module: "News Impact Intelligence",
        language: "Python",
        tech: "XGBoost/LightGBM, NLP w/ spaCy/BERT"
    },
    {
        module: "Smart Profit Taking Engine",
        language: "Python",
        tech: "Pandas, Monte Carlo, ATR/TA-Lib"
    },
    {
        module: "Market Regime Detection AI",
        language: "Python",
        tech: "HMMs, K-Means, LSTM/Transformer models"
    }
];

export default function ArchitecturePage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">System Architecture for Live Trading</h1>
        <p className="text-muted-foreground">
          High-level overview of the components and technologies required for a real-time trading system.
        </p>
      </header>
      
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>System Components</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="space-y-2">
                <h3 className="font-semibold">1. Next.js Web Application (Frontend)</h3>
                <p className="text-sm text-muted-foreground">
                  The user interface you are currently using. It's built with Next.js and React, and it's responsible for displaying data, handling user input, and sending requests to the Middleware Server.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">2. Middleware Server API (Backend)</h3>
                <p className="text-sm text-muted-foreground">
                  This is the critical "bridge" between the web app and your MT5 terminal. It would be a dedicated server (e.g., built with Node.js, Python, or Go) that exposes a secure API for the frontend to call. It translates web requests into commands for the MT5 EA.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">3. MetaTrader 5 Expert Advisor (EA)</h3>
                <p className="text-sm text-muted-foreground">
                  This is a custom bot written in MQL5 that runs directly within your MT5 terminal on a VPS or your local machine. It listens for commands from the Middleware Server to execute trades, fetch account data, and manage positions.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
            <CardHeader>
                <CardTitle>Core Trading & Risk Systems</CardTitle>
                <CardDescription>These systems form the brain of the trading operation, running on the middleware server.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <div className="space-y-2 p-4 rounded-lg bg-card-foreground/5">
                    <h3 className="font-semibold">Correlation Protection</h3>
                    <p className="text-sm text-muted-foreground">Monitors open trades to prevent over-exposure to highly correlated assets (e.g., multiple EUR pairs).</p>
                </div>
                <div className="space-y-2 p-4 rounded-lg bg-card-foreground/5">
                    <h3 className="font-semibold">Psychology & Emotion Detection</h3>
                    <p className="text-sm text-muted-foreground">Analyzes trading patterns to detect emotional decisions like "revenge trading" and can enforce cooling-off periods.</p>
                </div>
                <div className="space-y-2 p-4 rounded-lg bg-card-foreground/5">
                    <h3 className="font-semibold">Economic News Filter</h3>
                    <p className="text-sm text-muted-foreground">Automatically pauses trading activity around high-impact news events to avoid extreme volatility.</p>
                </div>
                <div className="space-y-2 p-4 rounded-lg bg-card-foreground/5">
                    <h3 className="font-semibold">Smart Profit Taking</h3>
                    <p className="text-sm text-muted-foreground">Implements dynamic exit strategies, like scaling out of positions at different profit targets to secure gains.</p>
                </div>
            </CardContent>
        </Card>

        <Card className="lg:col-span-3">
            <CardHeader>
                <CardTitle>Core Systems Tech Stack</CardTitle>
                <CardDescription>The technologies powering the backend trading and analysis engines.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Module</TableHead>
                            <TableHead>Language</TableHead>
                            <TableHead>Libraries & Tech</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {coreSystems.map((system) => (
                            <TableRow key={system.module}>
                                <TableCell className="font-semibold">{system.module}</TableCell>
                                <TableCell><Badge variant="outline">{system.language}</Badge></TableCell>
                                <TableCell className="text-muted-foreground">{system.tech}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
