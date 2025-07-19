// src/ai/flows/generate-trade-signals.ts
'use server';

/**
 * @fileOverview AI-driven trade signal generator flow. Leverages proven trading strategies to provide traders
 *               with real-time trade alerts, enhancing their decision-making process.
 *
 * - generateTradeSignals - A function that generates trade signals based on the provided strategies and market data.
 * - GenerateTradeSignalsInput - The input type for the generateTradeSignals function.
 * - GenerateTradeSignalsOutput - The return type for the generateTradeSignals function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTradeSignalsInputSchema = z.object({
  forexPairs: z.array(z.string()).describe('List of Forex pairs to analyze.'),
  cryptoCurrencies: z.array(z.string()).describe('List of cryptocurrencies to analyze.'),
  tradingStrategies: z.array(z.string()).describe('List of trading strategies to apply.'),
});
export type GenerateTradeSignalsInput = z.infer<typeof GenerateTradeSignalsInputSchema>;

const TradeSignalSchema = z.object({
  asset: z.string().describe('The trading asset (e.g., EUR/USD, BTC/USD).'),
  strategy: z.string().describe('The trading strategy used to generate the signal.'),
  signalType: z.enum(['BUY', 'SELL']).describe('The type of trading signal (BUY or SELL).'),
  entryPoint: z.number().describe('The suggested entry price for the trade.'),
  takeProfit: z.number().describe('The suggested take profit price for the trade.'),
  stopLoss: z.number().describe('The suggested stop loss price for the trade.'),
  confidenceLevel: z
    .number()
    .min(0)
    .max(1)
    .describe('The confidence level of the signal (0 to 1).'),
  reason: z.string().describe('Reasoning behind the generated signal.'),
});

const GenerateTradeSignalsOutputSchema = z.array(TradeSignalSchema).describe('Array of generated trade signals.');

export type GenerateTradeSignalsOutput = z.infer<typeof GenerateTradeSignalsOutputSchema>;

export async function generateTradeSignals(input: GenerateTradeSignalsInput): Promise<GenerateTradeSignalsOutput> {
  return generateTradeSignalsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTradeSignalsPrompt',
  input: {schema: GenerateTradeSignalsInputSchema},
  output: {schema: GenerateTradeSignalsOutputSchema},
  prompt: `You are an AI-powered trading signal generator. You analyze Forex pairs and cryptocurrencies based on a set of trading strategies and provide real-time trade alerts.

You will analyze the following Forex pairs: {{{forexPairs}}}

You will analyze the following cryptocurrencies: {{{cryptoCurrencies}}}

You will apply the following trading strategies: {{{tradingStrategies}}}

Based on your analysis, generate a list of trade signals, including the asset, strategy, signal type (BUY or SELL), a suggested entry point, take profit level, stop loss level, a confidence level (0 to 1), and the reasoning behind the signal. Format the output as a JSON array of trade signals.

Each trade signal object should conform to the following schema:
${TradeSignalSchema.description}\n${TradeSignalSchema.shape.asset.description}\n${TradeSignalSchema.shape.strategy.description}\n${TradeSignalSchema.shape.signalType.description}\n${TradeSignalSchema.shape.entryPoint.description}\n${TradeSignalSchema.shape.takeProfit.description}\n${TradeSignalSchema.shape.stopLoss.description}\n${TradeSignalSchema.shape.confidenceLevel.description}\n${TradeSignalSchema.shape.reason.description}`,
});

const generateTradeSignalsFlow = ai.defineFlow(
  {
    name: 'generateTradeSignalsFlow',
    inputSchema: GenerateTradeSignalsInputSchema,
    outputSchema: GenerateTradeSignalsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
