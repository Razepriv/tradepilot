
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Network, Server, Code } from "lucide-react";

export default function ArchitecturePage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">System Architecture for Live Trading</h1>
        <p className="text-muted-foreground">
          A guide to connecting this web application to a live MetaTrader 5 account.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Directly connecting a web browser to a desktop MT5 terminal is not possible due to security and technical limitations. To achieve real-time trade execution, a multi-component architecture is required. This guide outlines the three core components you would need to build or commission.
          </p>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-8">
        
        <Card className="flex flex-col">
          <CardHeader className="flex flex-row items-center gap-4">
            <Network className="w-10 h-10 text-primary" />
            <div>
              <CardTitle>1. Web Application (Frontend)</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex-grow space-y-4">
            <p>This is the Next.js application we are currently building. Its role is to provide the user interface for monitoring, analysis, and initiating trades.</p>
            <div className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 mt-1 text-green-500 shrink-0" />
                <span>This component is what you are building in Firebase Studio.</span>
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader className="flex flex-row items-center gap-4">
            <Server className="w-10 h-10 text-primary" />
            <div>
             <CardTitle>2. Middleware Server (Backend API)</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex-grow space-y-4">
            <p>This is a dedicated server that acts as a secure bridge between your web app and the MT5 terminal.</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>It needs an API (e.g., REST or WebSocket) that the web app can call.</li>
                <li>It handles user authentication and session management.</li>
                <li>It implements business logic (risk checks, logging).</li>
                <li>It communicates with the MT5 Expert Advisor, typically via a simple protocol over a local network (e.g., using ZeroMQ sockets).</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader className="flex flex-row items-center gap-4">
            <Code className="w-10 h-10 text-primary" />
            <div>
             <CardTitle>3. MT5 Expert Advisor (EA)</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex-grow space-y-4">
            <p>This is a bot written in MQL5 that runs continuously inside your MT5 terminal on a VPS or dedicated machine.</p>
             <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>It opens a communication channel (e.g., a ZeroMQ socket) to listen for commands from your middleware server.</li>
                <li>It executes trading functions like `OrderSend`, `OrderModify`, etc., based on the commands received.</li>
                <li>It can send data (account balance, open positions) back to the middleware server.</li>
            </ul>
          </CardContent>
        </Card>

      </div>

      <Separator />

      <div>
        <h3 className="text-xl font-semibold mb-4">How It Works Together</h3>
        <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
            <li>A user clicks the "Execute" button on a trade signal in the web app.</li>
            <li>The web app sends an authenticated API request to your Middleware Server (e.g., `POST /api/trades`).</li>
            <li>The Middleware Server validates the request and translates it into a command for the MT5 Expert Advisor.</li>
            <li>The server sends the command (e.g., a JSON message like `{"action": "BUY", "symbol": "EURUSD", "lots": 0.1}`) to the EA over the communication channel.</li>
            <li>The Expert Advisor, running in MT5, receives the command and executes the trade using MQL5's trading functions.</li>
            <li>The EA confirms the trade execution back to the Middleware Server, which then relays the success status back to the web app.</li>
        </ol>
      </div>

    </div>
  );
}
