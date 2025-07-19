import type { Strategy } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

export function StrategyCard({ strategy }: { strategy: Strategy }) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="text-lg">{strategy.name}</CardTitle>
                <CardDescription>{strategy.description}</CardDescription>
            </div>
            <Badge variant={strategy.type === 'Forex' ? 'default' : 'secondary'} className="capitalize shrink-0 ml-2">
                {strategy.type}
            </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 flex flex-col flex-grow">
        <div className="space-y-2 flex-grow">
            <div className="flex justify-between items-baseline">
              <span className="text-sm text-muted-foreground">Success Rate</span>
              <span className="font-semibold text-lg">{strategy.successRate}%</span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-sm text-muted-foreground">P&amp;L</span>
              <span className="font-semibold text-lg">${strategy.pnl.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-sm text-muted-foreground">RRR</span>
              <span className="font-semibold text-lg">{strategy.riskRewardRatio}</span>
            </div>
        </div>
        <Button className="w-full mt-auto" variant="outline">
          View Details <ArrowUpRight className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
