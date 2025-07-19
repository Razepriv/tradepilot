"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

const assets = ["EUR/USD", "GBP/USD", "USD/JPY", "AUD/USD"];
const correlationData = [
    // EUR/USD
    { asset: "EUR/USD", correlations: [1.00, 0.78, -0.65, 0.71] },
    // GBP/USD
    { asset: "GBP/USD", correlations: [0.78, 1.00, -0.55, 0.65] },
    // USD/JPY
    { asset: "USD/JPY", correlations: [-0.65, -0.55, 1.00, -0.82] },
    // AUD/USD
    { asset: "AUD/USD", correlations: [0.71, 0.65, -0.82, 1.00] },
];

const getCorrelationColor = (value: number) => {
    if (value >= 0.7 || value <= -0.7) {
        return "bg-red-500/30 text-red-100";
    }
    if (value >= 0.4 || value <= -0.4) {
        return "bg-amber-500/30 text-amber-100";
    }
    return "bg-green-500/30 text-green-100";
}

export function CorrelationMatrix() {
    return (
        <div className="w-full">
            <Table>
                <TableHeader>
                    <TableRow className="border-b-0">
                        <TableHead className="w-1/5"></TableHead>
                        {assets.map(asset => (
                            <TableHead key={asset} className="text-center font-bold text-muted-foreground w-1/5">{asset}</TableHead>
                        ))}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {correlationData.map(({ asset, correlations }) => (
                        <TableRow key={asset}>
                            <TableCell className="font-bold text-muted-foreground">{asset}</TableCell>
                            {correlations.map((corr, index) => (
                                <TableCell key={index} className="text-center">
                                    <span className={cn("inline-block font-mono text-sm rounded-md px-2 py-1 w-20 text-center", getCorrelationColor(corr))}>
                                        {corr.toFixed(2)}
                                    </span>
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}