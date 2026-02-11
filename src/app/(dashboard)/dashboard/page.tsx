"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  TrendingDown,
  Eye,
  MessageSquare,
  Calendar,
  Zap,
  ArrowUpRight,
  Clock,
  BarChart3,
  Sparkles,
} from "lucide-react";
import { mockDashboardStats, mockPosts, mockSchedule } from "@/lib/mock-data";
import Link from "next/link";

const statCards = [
  {
    title: "Total Reach",
    value: "142K",
    change: "+18.2%",
    trend: "up" as const,
    icon: Eye,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    title: "Avg. Engagement",
    value: "8.1%",
    change: "+23.5%",
    trend: "up" as const,
    icon: BarChart3,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    title: "Posts This Week",
    value: "8",
    change: "+3",
    trend: "up" as const,
    icon: MessageSquare,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    title: "Time Saved",
    value: "32h",
    change: "this month",
    trend: "neutral" as const,
    icon: Clock,
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
];

const platformIcons: Record<string, string> = {
  instagram: "bg-gradient-to-br from-pink-500 to-orange-400",
  linkedin: "bg-[#0A66C2]",
  twitter: "bg-black",
  facebook: "bg-[#1877F2]",
};

export default function DashboardPage() {
  const recentPosts = mockPosts.filter((p) => p.engagement).slice(0, 3);
  const upcoming = mockSchedule.filter((s) => s.status === "scheduled").slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Welcome back, Sarah. Here&apos;s your growth overview.
          </p>
        </div>
        <Link href="/chat">
          <Button className="gap-2 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700">
            <Sparkles className="h-4 w-4" />
            Generate Post
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.title} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.bg}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                {stat.trend === "up" && (
                  <div className="flex items-center gap-1 text-green-600 text-xs font-medium">
                    <TrendingUp className="h-3 w-3" />
                    {stat.change}
                  </div>
                )}
                {stat.trend === "neutral" && (
                  <span className="text-xs text-muted-foreground">{stat.change}</span>
                )}
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Recent Performance */}
        <Card className="lg:col-span-3">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold">Top Performing Posts</CardTitle>
            <Link href="/analytics">
              <Button variant="ghost" size="sm" className="text-xs gap-1">
                View All <ArrowUpRight className="h-3 w-3" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentPosts.map((post) => (
              <div
                key={post.id}
                className="flex items-start gap-4 rounded-lg border p-4 hover:bg-muted/50 transition-colors"
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    platformIcons[post.platform]
                  } text-white text-xs font-bold`}
                >
                  {post.platform.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm line-clamp-2 mb-2">{post.content}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{post.engagement!.likes} likes</span>
                    <span>{post.engagement!.comments} comments</span>
                    <span>{post.engagement!.shares} shares</span>
                    <span>{post.engagement!.saves} saves</span>
                  </div>
                </div>
                <Badge
                  variant="secondary"
                  className="shrink-0 bg-violet-50 text-violet-700 hover:bg-violet-100"
                >
                  {post.engagement!.engagement_score}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Upcoming Schedule */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold">Upcoming Posts</CardTitle>
            <Link href="/calendar">
              <Button variant="ghost" size="sm" className="text-xs gap-1">
                Calendar <ArrowUpRight className="h-3 w-3" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcoming.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-lg border p-3 hover:bg-muted/50 transition-colors"
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    platformIcons[item.platform]
                  } text-white text-xs font-bold`}
                >
                  {item.platform.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{item.content}</p>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                    <Calendar className="h-3 w-3" />
                    {item.date} at {item.time}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { href: "/chat", icon: Sparkles, label: "Generate Post", color: "from-violet-500 to-purple-600" },
              { href: "/accounts", icon: Zap, label: "Connect Account", color: "from-blue-500 to-cyan-500" },
              { href: "/tone", icon: MessageSquare, label: "Update Tone", color: "from-orange-500 to-red-500" },
              { href: "/analytics", icon: BarChart3, label: "View Analytics", color: "from-green-500 to-emerald-500" },
            ].map((action) => (
              <Link key={action.href} href={action.href}>
                <div className="flex items-center gap-3 rounded-lg border p-4 hover:bg-muted/50 transition-colors cursor-pointer group">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${action.color}`}>
                    <action.icon className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-sm font-medium group-hover:text-violet-600 transition-colors">
                    {action.label}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
