"use client";

import { useState } from "react";
import {
  Activity,
  BarChart3,
  FolderKanban,
  LayoutDashboard,
  Settings,
  Users,
} from "lucide-react";
import { AnimatedHamburger } from "@/components/ui/animated-hamburger";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/forms/switch";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/ui/data-table";
import { Progress } from "@/components/ui/progress";
import { Sheet } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export interface AdminDashboardTemplateProps {
  workspaceName?: string;
}

interface OrderRow {
  id: string;
  customer: string;
  plan: string;
  status: "Active" | "Pending" | "Paused";
  amount: number;
}

const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "users", label: "Customers", icon: Users },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

// TODO (Step 1 - Load Live Dashboard Data): Replace these sample KPIs and rows with
// authenticated data fetched from your database or Spring Boot API (`GET /api/admin/overview`).
// TODO (Step 2 - Protect Admin Route): Verify user session & admin role on the server before rendering.
const KPI_CARDS = [
  { label: "Total Revenue", value: "$42,800", delta: "+12.4%", progress: 78 },
  { label: "Active Users", value: "1,842", delta: "+8.1%", progress: 64 },
  { label: "Open Tickets", value: "14", delta: "-3 today", progress: 28 },
  { label: "System Uptime", value: "99.98%", delta: "Healthy", progress: 99 },
] as const;

const SAMPLE_ORDERS: OrderRow[] = [
  {
    id: "1",
    customer: "BrightSmile Dental",
    plan: "Pro Plan",
    status: "Active",
    amount: 240,
  },
  {
    id: "2",
    customer: "Cedarline Stay",
    plan: "Starter",
    status: "Pending",
    amount: 89,
  },
  {
    id: "3",
    customer: "PulseFlow Inc.",
    plan: "Scale Plan",
    status: "Active",
    amount: 590,
  },
  {
    id: "4",
    customer: "Meridian Advisory",
    plan: "Pro Plan",
    status: "Active",
    amount: 240,
  },
  {
    id: "5",
    customer: "Atelier Goods",
    plan: "Starter",
    status: "Paused",
    amount: 89,
  },
  {
    id: "6",
    customer: "Northstar Studio",
    plan: "Scale Plan",
    status: "Active",
    amount: 590,
  },
];

export function AdminDashboardTemplate({
  workspaceName = "Ops Console",
}: AdminDashboardTemplateProps) {
  const [activeNav, setActiveNav] = useState("overview");
  const [showRevenue, setShowRevenue] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderNavList = (onSelect?: () => void) => (
    <ul className="space-y-1">
      {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
        const isActive = activeNav === id;
        return (
          <li key={id}>
            <Button
              variant="ghost"
              aria-current={isActive ? "page" : undefined}
              type="button"
              onClick={() => {
                setActiveNav(id);
                onSelect?.();
              }}
              className={cn(
                "flex w-full items-center justify-start gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isActive
                  ? "bg-primary-muted text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </Button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="@container flex min-h-screen w-full bg-surface text-foreground">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-surface-elevated p-4 @4xl:flex">
        <div className="mb-6 flex items-center gap-2.5 px-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Activity className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="truncate text-sm font-semibold">
            {workspaceName}
          </span>
        </div>
        <nav aria-label="Dashboard" className="flex-1">
          {renderNavList()}
        </nav>
        <div className="mt-4 flex items-center gap-2.5 border-t border-border pt-4">
          <Avatar alt="Alex Park" size="sm" status="online" />
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold">Alex Park</p>
            <p className="truncate text-[11px] text-muted-foreground">
              Workspace owner
            </p>
          </div>
        </div>
      </aside>

      <Sheet
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        side="left"
        title={workspaceName}
        description="Choose a workspace view"
      >
        {renderNavList(() => setMobileOpen(false))}
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-surface-elevated px-4 @sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <AnimatedHamburger
              open={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="@4xl:hidden"
            />
            <div className="min-w-0">
              <h1 className="truncate text-base font-semibold capitalize">
                {NAV_ITEMS.find((item) => item.id === activeNav)?.label}
              </h1>
            </div>
          </div>
          <Badge variant="outline">Demo Data</Badge>
        </header>

        <main className="mx-auto min-w-0 w-full max-w-6xl flex-1 space-y-6 p-4 @sm:p-6">
          {activeNav === "overview" && (
            <div
              className={cn(
                "grid gap-4 @lg:grid-cols-2",
                showRevenue ? "@5xl:grid-cols-4" : "@5xl:grid-cols-3",
              )}
            >
              {KPI_CARDS.filter((_, i) => showRevenue || i !== 0).map(
                (card) => (
                  <Card
                    key={card.label}
                    className="space-y-3 rounded-xl border border-border bg-surface-elevated p-5 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-medium text-muted-foreground">
                        {card.label}
                      </p>
                      <Badge variant="primary">{card.delta}</Badge>
                    </div>
                    <p className="text-2xl font-semibold tracking-tight tabular-nums">
                      {card.value}
                    </p>
                    <Progress value={card.progress} size="sm" />
                  </Card>
                ),
              )}
            </div>
          )}
          {activeNav === "settings" && (
            <Card className="max-w-xl space-y-4 p-6">
              <h2 className="text-lg font-semibold">Overview preferences</h2>
              <Switch
                label="Show revenue"
                description="Display monthly revenue on the overview for this session."
                checked={showRevenue}
                onCheckedChange={setShowRevenue}
              />
            </Card>
          )}
          {activeNav === "projects" && (
            <section className="space-y-4">
              <h2 className="text-lg font-semibold">Work in progress</h2>
              <div className="grid gap-4 @3xl:grid-cols-3">
                {[
                  "Store migration",
                  "Customer onboarding",
                  "Reporting dashboard",
                ].map((name, i) => (
                  <Card key={name} className="space-y-5 p-5">
                    <Badge variant="secondary">
                      {["Testing", "Design", "Development"][i]}
                    </Badge>
                    <h3 className="text-xl font-semibold">{name}</h3>
                    <Progress
                      value={[86, 32, 58][i]}
                      showValue
                      label="Milestones"
                    />
                  </Card>
                ))}
              </div>
            </section>
          )}
          {activeNav === "analytics" && (
            <Card className="space-y-5 p-6">
              <h2 className="text-lg font-semibold">Active accounts by plan</h2>
              {["Starter", "Pro Plan", "Scale Plan"].map((plan) => {
                const group = SAMPLE_ORDERS.filter(
                  (order) => order.plan === plan,
                );
                const count = group.filter(
                  (order) => order.status === "Active",
                ).length;
                return (
                  <Progress
                    key={plan}
                    label={plan + " (" + count + " of " + group.length + ")"}
                    value={count}
                    max={group.length}
                  />
                );
              })}
            </Card>
          )}
          {(activeNav === "users" || activeNav === "overview") && (
            <section className="space-y-3">
              <h2 className="text-lg font-semibold">
                {activeNav === "overview"
                  ? "Recent accounts"
                  : "Customer directory"}
              </h2>
              <DataTable
                data={SAMPLE_ORDERS}
                pageSize={activeNav === "users" ? 8 : 4}
                searchPlaceholder="Search customers..."
                columns={[
                  { key: "customer", header: "Customer", sortable: true },
                  { key: "plan", header: "Plan", sortable: true },
                  {
                    key: "status",
                    header: "Status",
                    sortable: true,
                    render: (row) => (
                      <Badge
                        variant={
                          row.status === "Active"
                            ? "success"
                            : row.status === "Pending"
                              ? "warning"
                              : "secondary"
                        }
                      >
                        {row.status}
                      </Badge>
                    ),
                  },
                  {
                    key: "amount",
                    header: "Monthly",
                    sortable: true,
                    align: "right",
                    render: (row) => (
                      <span className="font-mono text-xs">
                        ${row.amount}/mo
                      </span>
                    ),
                  },
                ]}
              />
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
