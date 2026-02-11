"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Mic2,
  Upload,
  Globe,
  FileText,
  CheckCircle2,
  Sparkles,
  RefreshCw,
  Info,
  Pencil,
} from "lucide-react";
import { mockToneProfile } from "@/lib/mock-data";

const toneAttributes = [
  { label: "Conversational", value: 92 },
  { label: "Authoritative", value: 78 },
  { label: "Storytelling", value: 85 },
  { label: "Humor", value: 45 },
  { label: "Data-Driven", value: 62 },
  { label: "Emotional", value: 70 },
];

export default function TonePage() {
  const [activeTab, setActiveTab] = useState<"profile" | "upload">("profile");

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Tone Profile</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Train the AI to write in your unique voice
          </p>
        </div>
        <div className="flex rounded-lg border p-1">
          <Button
            variant={activeTab === "profile" ? "secondary" : "ghost"}
            size="sm"
            className="text-xs h-7"
            onClick={() => setActiveTab("profile")}
          >
            Current Profile
          </Button>
          <Button
            variant={activeTab === "upload" ? "secondary" : "ghost"}
            size="sm"
            className="text-xs h-7"
            onClick={() => setActiveTab("upload")}
          >
            Upload Content
          </Button>
        </div>
      </div>

      {activeTab === "profile" ? (
        <div className="space-y-6">
          {/* Tone Summary */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50">
                    <Mic2 className="h-5 w-5 text-violet-600" />
                  </div>
                  <div>
                    <CardTitle className="text-base">Your Writing Voice</CardTitle>
                    <CardDescription className="text-xs">
                      Last updated: Dec 1, 2025
                    </CardDescription>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                  <RefreshCw className="h-3 w-3" />
                  Retrain
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg bg-muted/50 p-4 text-sm leading-relaxed">
                {mockToneProfile.tone_summary}
              </div>
            </CardContent>
          </Card>

          {/* Tone Attributes */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Tone Attributes</CardTitle>
              <CardDescription className="text-xs">
                How the AI characterizes your writing style
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {toneAttributes.map((attr) => (
                <div key={attr.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{attr.label}</span>
                    <span className="text-muted-foreground">{attr.value}%</span>
                  </div>
                  <Progress value={attr.value} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Sample Posts */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Training Samples</CardTitle>
              <CardDescription className="text-xs">
                Posts used to learn your voice ({mockToneProfile.sample_posts.length} loaded)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockToneProfile.sample_posts.map((post, i) => (
                <div key={i} className="rounded-lg border p-4">
                  <p className="text-sm leading-relaxed">{post}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="secondary" className="text-[10px]">
                      Sample {i + 1}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Upload Methods */}
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="cursor-pointer hover:shadow-md transition-shadow border-dashed hover:border-violet-500">
              <CardContent className="flex flex-col items-center justify-center py-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 mb-3">
                  <FileText className="h-6 w-6 text-violet-600" />
                </div>
                <h3 className="font-semibold text-sm mb-1">Paste Posts</h3>
                <p className="text-xs text-muted-foreground text-center">
                  Copy and paste 10-50 of your best posts
                </p>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow border-dashed hover:border-violet-500">
              <CardContent className="flex flex-col items-center justify-center py-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 mb-3">
                  <Globe className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-sm mb-1">Website URL</h3>
                <p className="text-xs text-muted-foreground text-center">
                  We&apos;ll scrape your website for writing samples
                </p>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow border-dashed hover:border-violet-500">
              <CardContent className="flex flex-col items-center justify-center py-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 mb-3">
                  <Upload className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-sm mb-1">Upload File</h3>
                <p className="text-xs text-muted-foreground text-center">
                  Upload a CSV or text file of past content
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Paste Posts Form */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Paste Your Posts</CardTitle>
              <CardDescription className="text-xs">
                Paste 10-50 of your highest-performing posts, one per line
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Paste your posts here, separated by blank lines...

Example:
The biggest mistake I made in 2025? Trying to be everywhere at once.

Hot take: You don't need a massive audience to build a profitable business."
                className="min-h-[200px] text-sm"
              />

              <div className="space-y-2">
                <Label className="text-sm">Brand Description (optional)</Label>
                <Textarea
                  placeholder="Describe your brand voice, target audience, and key messaging themes..."
                  className="min-h-[80px] text-sm"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm">Website URL (optional)</Label>
                <Input placeholder="https://yourwebsite.com" className="text-sm" />
              </div>

              <div className="flex items-center gap-2 rounded-lg bg-blue-50 p-3 text-xs text-blue-700">
                <Info className="h-4 w-4 shrink-0" />
                <span>
                  The more examples you provide, the better the AI learns your tone.
                  We recommend at least 20 posts for optimal results.
                </span>
              </div>

              <Button className="w-full gap-2 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700">
                <Sparkles className="h-4 w-4" />
                Train My Tone Profile
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
