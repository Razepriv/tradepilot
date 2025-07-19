import { type GenerateTradeSignalsOutput } from "@/ai/flows/generate-trade-signals";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "../ui/button";

type SignalsTableProps = {
  signals: GenerateTradeSignalsOutput;
};

export function SignalsTable({ signals }: SignalsTableProps) {
  return (
    <TooltipProvider>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Asset</TableHead>
            <TableHead>Signal</TableHead>
            <TableHead>Timeframe</TableHead>
            <TableHead>Entry Price</TableHead>
            <TableHead>Take Profit</TableHead>
            <TableHead>Stop Loss</TableHead>
            <TableHead>RRR</TableHead>
            <TableHead>Confidence</TableHead>
            <TableHead>Strategy</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {signals.map((signal, index) => (
            <TableRow key={index}>
              <TableCell className="font-medium">{signal.asset}</TableCell>
              <TableCell>
                <Badge variant={signal.signalType === 'BUY' ? 'default' : 'destructive'}>
                  {signal.signalType}
                </Badge>
              </TableCell>
              <TableCell>{signal.timeframe}</TableCell>
              <TableCell>{signal.entryPoint.toFixed(5)}</TableCell>
              <TableCell className="text-green-500">{signal.takeProfit.toFixed(5)}</TableCell>
              <TableCell className="text-red-500">{signal.stopLoss.toFixed(5)}</TableCell>
              <TableCell>{signal.riskRewardRatio}</TableCell>
              <TableCell>
                <Tooltip delayDuration={0}>
                  <TooltipTrigger asChild>
                    <div className="flex items-center gap-2 cursor-help">
                        <Progress value={signal.confidenceLevel * 100} className="w-24 h-2" />
                        <span className="text-xs text-muted-foreground">{(signal.confidenceLevel * 100).toFixed(0)}%</span>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="max-w-xs">{signal.reason}</p>
                  </TooltipContent>
                </Tooltip>
              </TableCell>
              <TableCell className="text-muted-foreground text-xs">{signal.strategy}</TableCell>
              <TableCell className="text-right">
                <Button size="sm" variant="outline">Execute</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TooltipProvider>
  );
}
