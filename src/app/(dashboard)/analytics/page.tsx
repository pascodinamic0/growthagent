"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  TrendingUp,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Eye,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { mockEngagementData, mockPosts } from "@/lib/mock-data";

const metricCards = [
  {
    title: "Total Likes",
    value: "4,074",
    change: "+34.2%",
    trend: "up",
    icon: Heart,
    color: "text-red-500",
    bg: "bg-red-50",
  },
  {
    title: "Comments",
    value: "480",
    change: "+28.7%",
    trend: "up",
    icon: MessageCircle,
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    title: "Shares",
    value: "803",
    change: "+42.1%",
    trend: "up",
    icon: Share2,
    color: "text-green-500",
    bg: "bg-green-50",
  },
  {
    title: "Saves",
    value: "1,198",
    change: "+56.3%",
    trend: "up",
    icon: Bookmark,
    color: "text-violet-500",
    bg: "bg-violet-50",
  },
  {
    title: "Total Reach",
    value: "71.7K",
    change: "+22.8%",
    trend: "up",
    icon: Eye,
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    title: "Engagement Rate",
    value: "8.1%",
    change: "+2.3%",
    trend: "up",
    icon: BarChart3,
    color: "text-emerald-500",
    bg: "bg-emerald-50",
  },
];

const hookPerformance = [
  { hook: "Contrarian", score: 9.2, posts: 8 },
  { hook: "Story-Driven", score: 8.7, posts: 12 },
  { hook: "Direct Command", score: 8.1, posts: 6 },
  { hook: "Question-Based", score: 7.8, posts: 10 },
  { hook: "Data-Led", score: 7.5, posts: 5 },
];

export default function AnalyticsPage() {
  const publishedPosts = mockPosts.filter((p) => p.engagement);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Track your content performance and engagement trends
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Select defaultValue="30d">
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Platforms</SelectItem>
              <SelectItem value="instagram">Instagram</SelectItem>
              <SelectItem value="linkedin">LinkedIn</SelectItem>
              <SelectItem value="twitter">X (Twitter)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {metricCards.map((metric) => (
          <Card key={metric.title} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-4 pb-4">
              <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${metric.bg} mb-2`}>
                <metric.icon className={`h-4 w-4 ${metric.color}`} />
              </div>
              <div className="text-xl font-bold">{metric.value}</div>
              <p className="text-[10px] text-muted-foreground mb-1">{metric.title}</p>
              <div className="flex items-center gap-1 text-green-600 text-xs">
                <ArrowUpRight className="h-3 w-3" />
                {metric.change}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <Tabs defaultValue="engagement" className="space-y-4">
        <TabsList>
          <TabsTrigger value="engagement">Engagement Trend</TabsTrigger>
          <TabsTrigger value="reach">Reach</TabsTrigger>
          <TabsTrigger value="breakdown">Breakdown</TabsTrigger>
        </TabsList>

        <TabsContent value="engagement">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">
                Engagement Over Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={mockEngagementData}>
                    <defs>
                      <linearGradient id="colorLikes" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorComments" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "8px",
                        border: "1px solid #e5e7eb",
                        boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
                      }}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="likes"
                      stroke="#8b5cf6"
                      strokeWidth={2}
                      fill="url(#colorLikes)"
                    />
                    <Area
                      type="monotone"
                      dataKey="comments"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      fill="url(#colorComments)"
                    />
                    <Area
                      type="monotone"
                      dataKey="shares"
                      stroke="#10b981"
                      strokeWidth={2}
                      fillOpacity={0}
                    />
                    <Area
                      type="monotone"
                      dataKey="saves"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      fillOpacity={0}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reach">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">Reach Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockEngagementData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "8px",
                        border: "1px solid #e5e7eb",
                        boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
                      }}
                    />
                    <Bar
                      dataKey="reach"
                      fill="#8b5cf6"
                      radius={[4, 4, 0, 0]}
                      barSize={40}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="breakdown">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">
                Engagement Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={mockEngagementData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis type="number" tick={{ fontSize: 12 }} />
                    <YAxis dataKey="date" type="category" tick={{ fontSize: 12 }} width={60} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "8px",
                        border: "1px solid #e5e7eb",
                        boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="likes" fill="#8b5cf6" stackId="a" radius={0} />
                    <Bar dataKey="comments" fill="#3b82f6" stackId="a" radius={0} />
                    <Bar dataKey="shares" fill="#10b981" stackId="a" radius={0} />
                    <Bar dataKey="saves" fill="#f59e0b" stackId="a" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Hook Performance & Top Posts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Best Performing Hooks */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">
              Best Performing Hook Styles
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {hookPerformance.map((hook, i) => (
              <div
                key={hook.hook}
                className="flex items-center gap-3 rounded-lg border p-3"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-50 text-violet-600 font-bold text-sm">
                  #{i + 1}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{hook.hook}</p>
                  <p className="text-xs text-muted-foreground">
                    {hook.posts} posts
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-violet-600">
                    {hook.score}
                  </p>
                  <p className="text-[10px] text-muted-foreground">avg. score</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Top Posts */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">
              Top Performing Posts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {publishedPosts
              .sort(
                (a, b) =>
                  (b.engagement?.engagement_score || 0) -
                  (a.engagement?.engagement_score || 0)
              )
              .map((post, i) => (
                <div
                  key={post.id}
                  className="flex items-start gap-3 rounded-lg border p-3"
                >
                  <Badge
                    className={`shrink-0 ${
                      i === 0
                        ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    #{i + 1}
                  </Badge>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm line-clamp-2">{post.content}</p>
                    <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                      <span className="capitalize">{post.platform}</span>
                      <span>{post.engagement!.reach.toLocaleString()} reach</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-lg font-bold text-violet-600">
                      {post.engagement!.engagement_score}
                    </p>
                    <p className="text-[10px] text-muted-foreground">score</p>
                  </div>
                </div>
              ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
