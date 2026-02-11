"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sparkles,
  Send,
  Copy,
  Calendar,
  Check,
  ThumbsUp,
  Edit3,
  Hash,
  TrendingUp,
  Loader2,
  RefreshCw,
  Wand2,
} from "lucide-react";
import { mockPostVariations } from "@/lib/mock-data";

export default function ChatPage() {
  const [input, setInput] = useState("");
  const [platform, setPlatform] = useState("instagram");
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleGenerate = () => {
    if (!input.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowResults(true);
    }, 2000);
  };

  const handleCopy = (id: string, content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">AI Content Generator</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Describe your idea and get optimized post variations instantly
        </p>
      </div>

      {/* Input Section */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="flex gap-3">
              <Select value={platform} onValueChange={setPlatform}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="instagram">Instagram</SelectItem>
                  <SelectItem value="linkedin">LinkedIn</SelectItem>
                  <SelectItem value="twitter">X (Twitter)</SelectItem>
                  <SelectItem value="facebook">Facebook</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="tone">
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tone">My Tone Profile</SelectItem>
                  <SelectItem value="professional">Professional</SelectItem>
                  <SelectItem value="casual">Casual</SelectItem>
                  <SelectItem value="bold">Bold & Edgy</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="relative">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe your post idea, paste an article link, or share a raw thought...

Example: Write about why most people fail at social media marketing and the 3 frameworks that actually work for growing engagement."
                className="min-h-[140px] resize-none pr-12 text-sm"
              />
              <div className="absolute bottom-3 right-3 text-xs text-muted-foreground">
                {platform === "twitter" ? `${input.length}/280` : `${input.length} chars`}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <Badge variant="secondary" className="text-xs cursor-pointer hover:bg-muted">
                  Paste article link
                </Badge>
                <Badge variant="secondary" className="text-xs cursor-pointer hover:bg-muted">
                  Upload idea
                </Badge>
              </div>
              <Button
                onClick={handleGenerate}
                disabled={!input.trim() || loading}
                className="gap-2 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="h-4 w-4" />
                    Generate Variations
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {showResults && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-violet-600" />
              <h2 className="font-semibold">3 Variations Generated</h2>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 text-xs"
              onClick={() => {
                setLoading(true);
                setTimeout(() => setLoading(false), 1500);
              }}
            >
              <RefreshCw className="h-3 w-3" />
              Regenerate
            </Button>
          </div>

          {mockPostVariations.map((variation, index) => (
            <Card
              key={variation.id}
              className="hover:shadow-md transition-shadow group"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="secondary"
                      className="bg-violet-50 text-violet-700 text-xs"
                    >
                      Variation {index + 1}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {variation.hook_style}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <TrendingUp className="h-3.5 w-3.5 text-green-600" />
                    <span className="text-sm font-semibold text-green-600">
                      {variation.engagement_score_prediction}
                    </span>
                    <span className="text-xs text-muted-foreground">predicted</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-relaxed whitespace-pre-line">
                  {variation.content}
                </p>

                {/* Hashtags */}
                <div className="flex items-start gap-2">
                  <Hash className="h-3.5 w-3.5 text-muted-foreground mt-1 shrink-0" />
                  <div className="flex flex-wrap gap-1.5">
                    {variation.hashtags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs font-normal"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-2 border-t">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5 text-xs flex-1"
                    onClick={() => handleCopy(variation.id, variation.content)}
                  >
                    {copiedId === variation.id ? (
                      <>
                        <Check className="h-3 w-3 text-green-600" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5 text-xs flex-1"
                  >
                    <Edit3 className="h-3 w-3" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    className="gap-1.5 text-xs flex-1 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700"
                  >
                    <Calendar className="h-3 w-3" />
                    Schedule
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5 text-xs"
                  >
                    <ThumbsUp className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!showResults && !loading && (
        <div className="text-center py-16">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50 mx-auto mb-4">
            <Sparkles className="h-8 w-8 text-violet-600" />
          </div>
          <h3 className="font-semibold text-lg mb-2">Ready to create</h3>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            Enter your post idea above and the AI will generate 3 optimized
            variations with hooks, hashtags, and engagement predictions.
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {[
              "Growth tips for entrepreneurs",
              "Behind-the-scenes of my business",
              "Industry trend analysis",
              "Lessons from failure",
            ].map((suggestion) => (
              <Button
                key={suggestion}
                variant="outline"
                size="sm"
                className="text-xs"
                onClick={() => setInput(suggestion)}
              >
                {suggestion}
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
