"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2 } from "lucide-react";

const forexPairs = [
    { id: 'EUR/USD', label: 'EUR/USD' },
    { id: 'GBP/USD', label: 'GBP/USD' },
    { id: 'USD/JPY', label: 'USD/JPY' },
    { id: 'AUD/USD', label: 'AUD/USD' },
]

const cryptoCurrencies = [
    { id: 'BTC/USD', label: 'BTC/USD' },
    { id: 'ETH/USD', label: 'ETH/USD' },
    { id: 'SOL/USD', label: 'SOL/USD' },
    { id: 'DOGE/USD', label: 'DOGE/USD' },
]

const tradingStrategies = [
    { id: 'Lightning Multi-Timeframe Scalping', label: '⚡ Forex: Multi-Timeframe' },
    { id: 'Lightning Supply & Demand Scalping', label: '🎯 Forex: Supply & Demand' },
    { id: 'Smart Money Scalping (SMC Speed)', label: '🏎️ Forex: SMC Speed' },
    { id: 'Crypto Momentum Scalping', label: '⚡ Crypto: Momentum' },
    { id: 'Crypto Breakout Speed Scalping', label: '🚀 Crypto: Breakout' },
    { id: 'Grid Scalping Micro-Strategy', label: '🕷️ Crypto: Grid Scalping' },
]

const timeframes = ['M1', 'M3', 'M5', 'M15'];

const formSchema = z.object({
  forexPairs: z.array(z.string()),
  cryptoCurrencies: z.array(z.string()),
  tradingStrategies: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one strategy.",
  }),
  timeframe: z.string({
    required_error: "Please select a timeframe.",
  }),
}).refine((data) => data.forexPairs.length > 0 || data.cryptoCurrencies.length > 0, {
    message: "You have to select at least one asset.",
    path: ["forexPairs"],
});

type SignalFormProps = {
  onSubmit: (data: z.infer<typeof formSchema>) => void;
  isLoading: boolean;
};

export function SignalForm({ onSubmit, isLoading }: SignalFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      forexPairs: ['EUR/USD'],
      cryptoCurrencies: ['BTC/USD'],
      tradingStrategies: ['Lightning Multi-Timeframe Scalping', 'Crypto Breakout Speed Scalping'],
      timeframe: 'M5',
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Card>
          <CardHeader>
            <CardTitle>Analysis Configuration</CardTitle>
            <CardDescription>Select assets, strategies, and timeframe to analyze.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="timeframe"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Scalping Timeframe</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a timeframe" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {timeframes.map((tf) => (
                        <SelectItem key={tf} value={tf}>
                          {tf}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="tradingStrategies"
              render={() => (
                <FormItem>
                  <div className="mb-4">
                    <FormLabel className="text-base">Scalping Strategies</FormLabel>
                     <FormDescription>Select the strategies for the AI to use.</FormDescription>
                  </div>
                  {tradingStrategies.map((item) => (
                    <FormField
                      key={item.id}
                      control={form.control}
                      name="tradingStrategies"
                      render={({ field }) => (
                        <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(item.id)}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...(field.value || []), item.id])
                                  : field.onChange(field.value?.filter((value) => value !== item.id));
                              }}
                            />
                          </FormControl>
                          <FormLabel className="font-normal">{item.label}</FormLabel>
                        </FormItem>
                      )}
                    />
                  ))}
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="forexPairs"
              render={() => (
                <FormItem>
                  <div className="mb-4">
                    <FormLabel className="text-base">Forex Pairs</FormLabel>
                  </div>
                  {forexPairs.map((item) => (
                    <FormField
                      key={item.id}
                      control={form.control}
                      name="forexPairs"
                      render={({ field }) => (
                        <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(item.id)}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...(field.value || []), item.id])
                                  : field.onChange(field.value?.filter((value) => value !== item.id));
                              }}
                            />
                          </FormControl>
                          <FormLabel className="font-normal">{item.label}</FormLabel>
                        </FormItem>
                      )}
                    />
                  ))}
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="cryptoCurrencies"
              render={() => (
                <FormItem>
                  <div className="mb-4">
                    <FormLabel className="text-base">Cryptocurrencies</FormLabel>
                  </div>
                  {cryptoCurrencies.map((item) => (
                    <FormField
                      key={item.id}
                      control={form.control}
                      name="cryptoCurrencies"
                      render={({ field }) => (
                        <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(item.id)}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...(field.value || []), item.id])
                                  : field.onChange(field.value?.filter((value) => value !== item.id));
                              }}
                            />
                          </FormControl>
                          <FormLabel className="font-normal">{item.label}</FormLabel>
                        </FormItem>
                      )}
                    />
                  ))}
                   <FormMessage>{(form.formState.errors.forexPairs || form.formState.errors.cryptoCurrencies) && form.formState.errors.root?.message}</FormMessage>
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Generate Signals
            </Button>
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
