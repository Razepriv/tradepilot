"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, History, LayoutDashboard, LineChart, Network, Settings, SigmaSquare } from "lucide-react";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar";

const menuItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/signals", label: "AI Signals", icon: Bot },
  { href: "/backtesting", label: "Backtesting", icon: History },
  { href: "/charts", label: "Live Charts", icon: LineChart },
  { href: "/architecture", label: "Architecture", icon: Network },
];

const settingsItem = { href: "/settings", label: "Settings", icon: Settings };

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2 group-data-[collapsible=icon]:justify-center">
          <SigmaSquare className="w-8 h-8 text-primary shrink-0" />
          <h1 className="text-xl font-semibold group-data-[collapsible=icon]:hidden">TradePilot</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  isActive={pathname.startsWith(item.href)}
                  tooltip={item.label}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href={settingsItem.href} passHref>
              <SidebarMenuButton
                isActive={pathname === settingsItem.href}
                tooltip={settingsItem.label}
              >
                <settingsItem.icon className="h-5 w-5" />
                <span>{settingsItem.label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
