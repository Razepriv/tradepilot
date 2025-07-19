"use client";

import { useState } from "react";
import { generateTradeSignals, type GenerateTradeSignalsOutput } from "@/ai/flows/generate-trade-signals";
import { SignalForm } from "./signal-form";
import { SignalsTable } from "./signals-table";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function SignalGenerationClient() {
  const [signals, setSignals] = useState<GenerateTradeSignalsOutput>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateSignals = async (data: any) => {
    setIsLoading(true);
    setError(null);
    setSignals([]);
    try {
      const result = await generateTradeSignals(data);
      setSignals(result);
    } catch (e) {
      setError("Failed to generate signals. Please try again.");
      console.error(e);
    }
    setIsLoading(false);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <SignalForm onSubmit={handleGenerateSignals} isLoading={isLoading} />
      </div>
      <div className="lg:col-span-2">
        <Card>
          <CardContent className="p-6 min-h-[500px] flex flex-col justify-center">
            {isLoading ? (
              <div className="space-y-4">
                <p className="text-center text-muted-foreground">Generating signals, please wait...</p>
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-2/3" />
              </div>
            ) : error ? (
              <div className="text-center py-10 text-destructive">
                <p>{error}</p>
              </div>
            ) : signals.length > 0 ? (
              <SignalsTable signals={signals} />
            ) : (
              <div className="text-center py-10 text-muted-foreground">
                <p>Generated signals will appear here.</p>
                <p className="text-sm">Configure your analysis and click "Generate Signals".</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
