"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { KeyRound, Bell, ShieldCheck, Loader2, BrainCircuit, Newspaper } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function SettingsPage() {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [server, setServer] = useState("");
  const [isConnecting, setIsConnecting] = useState(false);
  const { toast } = useToast();

  const handleConnect = async () => {
    if (!loginId || !password || !server) {
      toast({
        title: "Connection Failed",
        description: "Please fill in all MT5 account fields.",
        variant: "destructive",
      });
      return;
    }

    setIsConnecting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simulate a random success/failure
    if (Math.random() > 0.3) { // 70% chance of success
      toast({
        title: "Connection Successful",
        description: "Your MT5 account has been connected.",
      });
    } else {
      toast({
        title: "Connection Failed",
        description: "Could not connect to the MT5 server. Please check your credentials.",
        variant: "destructive",
      });
    }

    setIsConnecting(false);
  };
  
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Settings &amp; Configuration</h1>
        <p className="text-muted-foreground">
          Manage your account, trading parameters, and notifications.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>MT5 Account</CardTitle>
              <CardDescription>Connect and manage your MetaTrader 5 account.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="mt5-login">Login ID</Label>
                <Input id="mt5-login" placeholder="Your MT5 account number" value={loginId} onChange={(e) => setLoginId(e.target.value)} disabled={isConnecting} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="mt5-password">Password</Label>
                <Input id="mt5-password" type="password" placeholder="Your MT5 account password" value={password} onChange={(e) => setPassword(e.target.value)} disabled={isConnecting} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="mt5-server">Server</Label>
                <Input id="mt5-server" placeholder="Your broker's server name" value={server} onChange={(e) => setServer(e.target.value)} disabled={isConnecting} />
              </div>
              <Button onClick={handleConnect} disabled={isConnecting}>
                {isConnecting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <KeyRound className="mr-2 h-4 w-4" />
                )}
                {isConnecting ? 'Connecting...' : 'Connect Account'}
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Trade Guardian</CardTitle>
              <CardDescription>AI-powered protection against common trading pitfalls.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <Label htmlFor="revenge-trading" className="font-semibold flex items-center gap-2"><BrainCircuit className="h-4 w-4" />Psychology & Emotion Detection</Label>
                  <p className="text-xs text-muted-foreground">Detects revenge trading and forces a cooling-off period after consecutive losses.</p>
                </div>
                <Switch id="revenge-trading" defaultChecked />
              </div>
              <Separator />
               <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <Label htmlFor="news-filter" className="font-semibold flex items-center gap-2"><Newspaper className="h-4 w-4" />Economic News Filter</Label>
                  <p className="text-xs text-muted-foreground">Automatically pauses trading 30 minutes before and after high-impact news events.</p>
                </div>
                <Switch id="news-filter" defaultChecked />
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Risk Management</CardTitle>
              <CardDescription>Set your global risk parameters.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Label>Risk per Trade</Label>
                <div className="flex items-center gap-4">
                  <Slider defaultValue={[1]} max={5} step={0.5} />
                  <span className="font-mono text-sm">1.0%</span>
                </div>
              </div>
              <div className="space-y-4">
                <Label>Max Daily Drawdown</Label>
                 <div className="flex items-center gap-4">
                  <Slider defaultValue={[5]} max={25} step={1} />
                  <span className="font-mono text-sm">5%</span>
                </div>
              </div>
               <Separator />
               <div className="space-y-4">
                <Label>Smart Profit Taking</Label>
                <RadioGroup defaultValue="aggressive" className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="standard" id="tp-standard" />
                    <Label htmlFor="tp-standard" className="font-normal">Standard <span className="text-xs text-muted-foreground">(Close full at TP)</span></Label>
                  </div>
                   <div className="flex items-center space-x-2">
                    <RadioGroupItem value="aggressive" id="tp-aggressive" />
                    <Label htmlFor="tp-aggressive" className="font-normal">Aggressive <span className="text-xs text-muted-foreground">(50% at 1:1 R/R, rest runs)</span></Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="conservative" id="tp-conservative" />
                    <Label htmlFor="tp-conservative" className="font-normal">Conservative <span className="text-xs text-muted-foreground">(25% at 1:1, 50% at 2:1)</span></Label>
                  </div>
                </RadioGroup>
              </div>
              <Button variant="outline" className="w-full">
                <ShieldCheck className="mr-2 h-4 w-4" />
                Save Risk Settings
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Manage your alert preferences.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="push-notifications" className="cursor-pointer">Push Notifications</Label>
                <Switch id="push-notifications" defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <Label htmlFor="email-alerts" className="cursor-pointer">Email Alerts</Label>
                <Switch id="email-alerts" defaultChecked />
              </div>
              <Separator />
               <div className="flex items-center justify-between">
                <Label htmlFor="trade-execution-alerts" className="cursor-pointer">Trade Execution Alerts</Label>
                <Switch id="trade-execution-alerts" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
