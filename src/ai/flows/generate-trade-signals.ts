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
  timeframe: z.string().describe('The timeframe for the analysis (e.g., M1, M5, M15).'),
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
  riskRewardRatio: z.string().describe('The risk/reward ratio for the trade (e.g., "1:2").'),
  timeframe: z.string().describe('The timeframe on which the signal was generated.'),
});

const GenerateTradeSignalsOutputSchema = z.array(TradeSignalSchema).describe('Array of generated trade signals.');

export type GenerateTradeSignalsOutput = z.infer<typeof GenerateTradeSignalsOutputSchema>;

export async function generateTradeSignals(input: GenerateTradeSignalsInput): Promise<GenerateTradeSignalsOutput> {
  return generateTradeSignalsFlow(input);
}

const FOREX_STRATEGIES = `
### Strategy 1: Lightning Multi-Timeframe Scalping 🌩️
**Timeframes for Scalping:** Main Chart: 1-minute, Direction Check: 5-minute, Big Picture: 15-minute
**Rules:** 
1. 5-15 minute trend MUST be up for BUYs, down for SELLs.
2. 1-minute shows momentum spike (RSI > 60 for BUY, < 40 for SELL OR MACD crossing).
3. Enter on 1-minute pullback.
4. Exit within 5-15 pips.
5. Stop loss 3-5 pips.

### Strategy 2: Lightning Supply & Demand Scalping 🎯
**Setup:** Use 1-minute and 5-minute charts. Mark strong support/resistance zones.
**Rules:**
1. Mark zones on 5-min chart (where price bounced 3+ times).
2. Switch to 1-min for entry timing.
3. Price hits zone → Wait for 1-2 candle confirmation.
4. Enter with tight stop (3-5 pips).
5. Exit at first target (8-12 pips profit).

### Strategy 3: Smart Money Scalping (SMC Speed) 🏎️
**Setup:** 1-minute chart for entries, 5-minute chart for structure. Look for Order Blocks.
**Rules:**
1. Find Order Block on 5-min (big green/red candle with rejection).
2. Wait for retest on 1-min chart.
3. Enter on first bounce from Order Block.
4. Quick exit at next structure level (10-15 pips).
5. Tight stop below/above Order Block (4-6 pips).
`;

const CRYPTO_STRATEGIES = `
### Strategy 4: Crypto Momentum Scalping ⚡
**Setup:** 1-minute Bitcoin/Ethereum charts. Use Volume, RSI, MACD. Trade only during high volume hours.
**Rules:**
1. High volume spike (2x average volume).
2. RSI crosses above 60 (bullish) or below 40 (bearish).
3. MACD shows momentum in same direction.
4. Enter immediately with tight stop.
5. Exit at first resistance/support (1-3% move).

### Strategy 5: Crypto Breakout Speed Scalping 🚀
**Setup:** 1-minute crypto charts. Mark resistance levels from 5-minute chart. Wait for volume breakout.
**Rules:**
1. Mark key resistance on 5-min chart.
2. Switch to 1-min for timing.
3. Volume must double on breakout candle.
4. Enter on breakout with volume confirmation.
5. Exit at 2-4% move or first rejection.

### Strategy 6: Grid Scalping Micro-Strategy 🕷️
**Setup:** Use only during sideways markets. 1-minute charts with tight grids (0.5-1% spacing).
**Rules:**
1. Identify sideways range.
2. Set micro buy orders every 0.5-1% down.
3. Set micro sell orders every 0.5-1% up.
4. Take profits quickly.
5. Cancel all orders if range breaks.
`;


const prompt = ai.definePrompt({
  name: 'generateTradeSignalsPrompt',
  input: {schema: GenerateTradeSignalsInputSchema},
  output: {schema: GenerateTradeSignalsOutputSchema},
  prompt: `You are an expert AI scalping signal generator. You analyze Forex pairs and cryptocurrencies based on a set of high-speed scalping strategies and provide real-time trade alerts. All trades are quick, lasting from 1 to 15 minutes.

You will analyze the following Forex pairs: {{{forexPairs}}}
You will analyze the following cryptocurrencies: {{{cryptoCurrencies}}}
You will apply ONLY the following selected trading strategies: {{{tradingStrategies}}}
The analysis will be performed on the following timeframe: {{{timeframe}}}

Here are the detailed definitions of the available strategies:

## FOREX SCALPING STRATEGIES
${FOREX_STRATEGIES}

## CRYPTO SCALPING STRATEGIES
${CRYPTO_STRATEGIES}

Based on your analysis of the *current market conditions* for the given assets and timeframe, generate a list of trade signals. Each signal must be actionable NOW. Each signal must include the asset, strategy, signal type (BUY or SELL), a suggested entry point, take profit level, stop loss level, a confidence level (0 to 1), the reasoning behind the signal based on the strategy rules, the risk/reward ratio, and the timeframe used. Format the output as a JSON array of trade signals.`,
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
