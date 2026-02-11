"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Calendar as CalendarIcon,
  Clock,
  Instagram,
  Linkedin,
  Twitter,
  MoreHorizontal,
} from "lucide-react";
import { mockSchedule } from "@/lib/mock-data";

const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const platformStyle: Record<string, { bg: string; icon: React.ElementType; label: string }> = {
  instagram: { bg: "bg-gradient-to-br from-pink-500 to-orange-400", icon: Instagram, label: "IG" },
  linkedin: { bg: "bg-[#0A66C2]", icon: Linkedin, label: "LI" },
  twitter: { bg: "bg-black", icon: Twitter, label: "X" },
  facebook: { bg: "bg-[#1877F2]", icon: CalendarIcon, label: "FB" },
};

// Generate calendar days for February 2026
function getCalendarDays() {
  const days = [];
  // Feb 2026 starts on Sunday (day 0), we need Monday as start
  // Feb 1, 2026 = Sunday, so we add padding for Mon-Sat before
  const paddingBefore = 6; // Sun is at end of week in Mon-first calendar
  for (let i = 0; i < paddingBefore; i++) {
    days.push({ day: 26 + i, month: "Jan", isCurrentMonth: false });
  }
  for (let i = 1; i <= 28; i++) {
    days.push({ day: i, month: "Feb", isCurrentMonth: true });
  }
  // Fill remaining slots
  const remaining = 7 - (days.length % 7);
  if (remaining < 7) {
    for (let i = 1; i <= remaining; i++) {
      days.push({ day: i, month: "Mar", isCurrentMonth: false });
    }
  }
  return days;
}

export default function CalendarPage() {
  const [view, setView] = useState<"calendar" | "list">("calendar");
  const calendarDays = getCalendarDays();
  const today = 11; // Feb 11

  const getPostsForDay = (day: number, isCurrentMonth: boolean) => {
    if (!isCurrentMonth) return [];
    const dateStr = `2026-02-${day.toString().padStart(2, "0")}`;
    return mockSchedule.filter((s) => s.date === dateStr);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Content Calendar</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Schedule and manage your upcoming posts
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex rounded-lg border p-1">
            <Button
              variant={view === "calendar" ? "secondary" : "ghost"}
              size="sm"
              className="text-xs h-7 px-3"
              onClick={() => setView("calendar")}
            >
              Calendar
            </Button>
            <Button
              variant={view === "list" ? "secondary" : "ghost"}
              size="sm"
              className="text-xs h-7 px-3"
              onClick={() => setView("list")}
            >
              List
            </Button>
          </div>
          <Button className="gap-2 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700">
            <Plus className="h-4 w-4" />
            Schedule Post
          </Button>
        </div>
      </div>

      {view === "calendar" ? (
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <h2 className="text-lg font-semibold">February 2026</h2>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              <Button variant="outline" size="sm" className="text-xs">
                Today
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-px mb-1">
              {daysOfWeek.map((day) => (
                <div
                  key={day}
                  className="text-center text-xs font-medium text-muted-foreground py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-px bg-border rounded-lg overflow-hidden">
              {calendarDays.map((calDay, index) => {
                const posts = getPostsForDay(calDay.day, calDay.isCurrentMonth);
                const isToday = calDay.isCurrentMonth && calDay.day === today;

                return (
                  <div
                    key={index}
                    className={`min-h-[110px] bg-background p-2 ${
                      !calDay.isCurrentMonth ? "opacity-40" : ""
                    }`}
                  >
                    <div
                      className={`text-xs font-medium mb-1.5 ${
                        isToday
                          ? "flex h-6 w-6 items-center justify-center rounded-full bg-violet-600 text-white"
                          : "text-muted-foreground"
                      }`}
                    >
                      {calDay.day}
                    </div>
                    <div className="space-y-1">
                      {posts.map((post) => {
                        const pStyle = platformStyle[post.platform];
                        return (
                          <div
                            key={post.id}
                            className="flex items-center gap-1.5 rounded-md bg-muted/80 px-1.5 py-1 cursor-pointer hover:bg-muted transition-colors"
                          >
                            <div
                              className={`h-4 w-4 rounded-sm ${pStyle.bg} flex items-center justify-center shrink-0`}
                            >
                              <span className="text-[8px] font-bold text-white">
                                {pStyle.label}
                              </span>
                            </div>
                            <span className="text-[10px] truncate">
                              {post.time}
                            </span>
                            {post.status === "draft" && (
                              <span className="text-[8px] text-orange-600">Draft</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-3 rounded-sm bg-gradient-to-br from-pink-500 to-orange-400" />
                Instagram
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-3 rounded-sm bg-[#0A66C2]" />
                LinkedIn
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-3 rounded-sm bg-black" />
                X (Twitter)
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-3 rounded-sm bg-[#1877F2]" />
                Facebook
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* List View */
        <div className="space-y-3">
          {mockSchedule.map((item) => {
            const pStyle = platformStyle[item.platform];
            const PIcon = pStyle.icon;
            return (
              <Card key={item.id} className="hover:shadow-md transition-shadow">
                <CardContent className="py-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${pStyle.bg} text-white shrink-0`}
                    >
                      <PIcon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {item.content}
                      </p>
                      <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <CalendarIcon className="h-3 w-3" />
                          {item.date}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {item.time}
                        </div>
                      </div>
                    </div>
                    <Badge
                      variant={
                        item.status === "published"
                          ? "default"
                          : item.status === "scheduled"
                          ? "secondary"
                          : "outline"
                      }
                      className={
                        item.status === "published"
                          ? "bg-green-100 text-green-700"
                          : item.status === "scheduled"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-orange-100 text-orange-700 border-orange-200"
                      }
                    >
                      {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                    </Badge>
                    <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
