import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { KeyRound, Bell, ShieldCheck } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Settings &amp; Configuration</h1>
        <p className="text-muted-foreground">
          Manage your account, trading parameters, and notifications.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>MT5 Account</CardTitle>
            <CardDescription>Connect and manage your MetaTrader 5 account.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="mt5-login">Login ID</Label>
              <Input id="mt5-login" placeholder="Your MT5 account number" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mt5-password">Password</Label>
              <Input id="mt5-password" type="password" placeholder="Your MT5 account password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mt5-server">Server</Label>
              <Input id="mt5-server" placeholder="Your broker's server name" />
            </div>
            <Button>
              <KeyRound className="mr-2 h-4 w-4" />
              Connect Account
            </Button>
          </CardContent>
        </Card>
        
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
                  <Slider defaultValue={[1.5]} max={5} step={0.1} />
                  <span className="font-mono text-sm">1.5%</span>
                </div>
              </div>
              <div className="space-y-4">
                <Label>Max Drawdown</Label>
                 <div className="flex items-center gap-4">
                  <Slider defaultValue={[10]} max={25} step={1} />
                  <span className="font-mono text-sm">10%</span>
                </div>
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
