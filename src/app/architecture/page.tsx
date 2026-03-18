
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function ArchitecturePage() {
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

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">System Architecture</h1>
        <p className="text-muted-foreground">
          High-level overview of the technical components powering the trading system.
        </p>
      </header>
      
      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Trading Modules Tech Stack</CardTitle>
            <CardDescription>
              Backend systems responsible for risk management and AI analysis.
            </CardDescription>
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
