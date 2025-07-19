import { SignalGenerationClient } from "@/components/signals/signal-generation-client";

export default function SignalsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">AI Signal Generation</h1>
        <p className="text-muted-foreground">
          Leverage AI to generate high-probability trade signals based on proven strategies.
        </p>
      </header>
      <SignalGenerationClient />
    </div>
  );
}
