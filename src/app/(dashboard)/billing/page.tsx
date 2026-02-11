"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  CreditCard,
  CheckCircle2,
  ArrowUpRight,
  Download,
  Zap,
  Users,
  Sparkles,
  Calendar,
} from "lucide-react";
import { pricingPlans } from "@/lib/mock-data";

const invoices = [
  { id: "INV-001", date: "Feb 1, 2026", amount: "$29.00", status: "Paid" },
  { id: "INV-002", date: "Jan 1, 2026", amount: "$29.00", status: "Paid" },
  { id: "INV-003", date: "Dec 1, 2025", amount: "$29.00", status: "Paid" },
  { id: "INV-004", date: "Nov 1, 2025", amount: "$0.00", status: "Free Trial" },
];

export default function BillingPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Billing</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Manage your subscription and billing details
        </p>
      </div>

      {/* Current Plan */}
      <Card className="border-violet-200 bg-gradient-to-br from-violet-50/50 to-purple-50/50">
        <CardContent className="pt-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-600">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold">Pro Plan</h2>
                  <Badge className="bg-violet-100 text-violet-700 hover:bg-violet-100">
                    Current
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  $29/month &middot; Renews Mar 1, 2026
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm">
              Change Plan
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-lg border bg-white/80 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-4 w-4 text-blue-600" />
                <span className="text-xs text-muted-foreground">Accounts</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold">3 / 5</span>
              </div>
              <Progress value={60} className="h-1.5 mt-2" />
            </div>

            <div className="rounded-lg border bg-white/80 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-4 w-4 text-violet-600" />
                <span className="text-xs text-muted-foreground">Generations</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold">Unlimited</span>
              </div>
              <p className="text-xs text-green-600 mt-2">No limits</p>
            </div>

            <div className="rounded-lg border bg-white/80 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="h-4 w-4 text-orange-600" />
                <span className="text-xs text-muted-foreground">Next Billing</span>
              </div>
              <span className="text-lg font-bold">Mar 1</span>
              <p className="text-xs text-muted-foreground mt-2">$29.00</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Upgrade Options */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Upgrade Your Plan</CardTitle>
          <CardDescription className="text-xs">
            Get more accounts and features with a higher plan
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {pricingPlans
              .filter((p) => p.name === "Agency" || p.name === "Enterprise")
              .map((plan) => (
                <div
                  key={plan.name}
                  className="rounded-lg border p-5 hover:shadow-md transition-shadow"
                >
                  <h3 className="font-semibold text-lg mb-1">{plan.name}</h3>
                  <p className="text-2xl font-bold mb-1">
                    {plan.price}
                    <span className="text-sm text-muted-foreground font-normal">
                      {plan.period}
                    </span>
                  </p>
                  <p className="text-xs text-muted-foreground mb-4">
                    {plan.description}
                  </p>
                  <ul className="space-y-2 mb-4">
                    {plan.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs">
                        <CheckCircle2 className="h-3.5 w-3.5 text-violet-600 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="outline"
                    className="w-full text-sm"
                  >
                    {plan.cta}
                  </Button>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Payment Method */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Payment Method</CardTitle>
            <Button variant="outline" size="sm" className="text-xs">
              Update
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 rounded-lg border p-4">
            <div className="flex h-10 w-14 items-center justify-center rounded-md bg-gradient-to-r from-blue-600 to-blue-700 text-white text-xs font-bold">
              VISA
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Visa ending in 4242</p>
              <p className="text-xs text-muted-foreground">Expires 08/2028</p>
            </div>
            <Badge variant="secondary" className="text-xs">Default</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Invoice History */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Invoice History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {invoices.map((invoice) => (
              <div
                key={invoice.id}
                className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">{invoice.id}</p>
                    <p className="text-xs text-muted-foreground">{invoice.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium">{invoice.amount}</span>
                  <Badge
                    variant="secondary"
                    className={
                      invoice.status === "Paid"
                        ? "bg-green-100 text-green-700"
                        : "bg-blue-100 text-blue-700"
                    }
                  >
                    {invoice.status}
                  </Badge>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
