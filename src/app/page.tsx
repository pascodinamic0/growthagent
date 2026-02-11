import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Zap,
  MessageSquare,
  Calendar,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Clock,
  Shield,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-purple-600">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">GrowthAgent</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition">
              Features
            </Link>
            <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition">
              Pricing
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">Log in</Button>
            </Link>
            <Link href="/signup">
              <Button size="sm" className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700">
                Get Started Free
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full border bg-muted/50 px-4 py-1.5 text-sm text-muted-foreground mb-8">
            <Sparkles className="h-3.5 w-3.5 text-violet-600" />
            AI-Powered Marketing Employee
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            Your Social Media
            <br />
            <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              Growth Engine
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            An autonomous AI agent that learns your voice, generates high-performing content,
            and publishes across all your social accounts. More engagement, less effort.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup">
              <Button size="lg" className="gap-2 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 px-8 h-12 text-base shadow-lg shadow-violet-500/25">
                Start Free Trial
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" size="lg" className="gap-2 h-12 text-base px-8">
                View Demo
              </Button>
            </Link>
          </div>

          <div className="flex items-center justify-center gap-6 mt-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              No credit card required
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              14-day free trial
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              Cancel anytime
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y bg-muted/30">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "10x", label: "Faster Content Creation" },
            { value: "47%", label: "Avg. Engagement Increase" },
            { value: "32h", label: "Saved Per Month" },
            { value: "2,500+", label: "Active Users" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Everything you need to dominate social
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From AI-powered content generation to automated publishing, GrowthAgent handles your entire social media workflow.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Sparkles,
                title: "Tone Learning Engine",
                description:
                  "Upload your past content and watch AI learn your unique voice. Every generated post sounds authentically you.",
              },
              {
                icon: MessageSquare,
                title: "AI Content Generation",
                description:
                  "Get 3 post variations with hooks, CTAs, and hashtags. Each optimized for maximum engagement on your target platform.",
              },
              {
                icon: Calendar,
                title: "Smart Scheduling",
                description:
                  "Calendar-based scheduling with optimal timing suggestions. Queue management with timezone detection.",
              },
              {
                icon: BarChart3,
                title: "Engagement Analytics",
                description:
                  "Track likes, comments, shares, saves, and reach. See what works and let AI optimize future content.",
              },
              {
                icon: TrendingUp,
                title: "Semi-Autopilot Mode",
                description:
                  "Set your posting frequency. AI generates daily drafts for your approval, then auto-schedules approved content.",
              },
              {
                icon: Shield,
                title: "Multi-Platform Support",
                description:
                  "Connect Instagram, Facebook, LinkedIn, and X. One dashboard to manage all your social presence.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl border bg-card p-6 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 mb-4">
                  <feature.icon className="h-5 w-5 text-violet-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              How it works
            </h2>
            <p className="text-muted-foreground text-lg">
              Get up and running in minutes, not days.
            </p>
          </div>

          <div className="space-y-8">
            {[
              {
                step: "01",
                icon: Clock,
                title: "Connect your accounts",
                description:
                  "Link your Instagram, Facebook, LinkedIn, and X accounts with secure OAuth. Takes 60 seconds.",
              },
              {
                step: "02",
                icon: Sparkles,
                title: "Train your AI voice",
                description:
                  "Upload 10-50 past posts or your website URL. Our AI learns your unique tone, style, and messaging.",
              },
              {
                step: "03",
                icon: MessageSquare,
                title: "Generate & approve content",
                description:
                  "Tell the AI your topic or paste an idea. Get 3 optimized variations instantly. Edit, approve, and schedule.",
              },
              {
                step: "04",
                icon: TrendingUp,
                title: "Watch your engagement soar",
                description:
                  "AI continuously learns from your engagement data to generate even better content over time.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex gap-6 items-start rounded-2xl border bg-card p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 text-white font-bold text-sm">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Ready to automate your growth?
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Join 2,500+ creators and businesses using GrowthAgent to scale their social media presence.
          </p>
          <Link href="/signup">
            <Button size="lg" className="gap-2 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 px-8 h-12 text-base shadow-lg shadow-violet-500/25">
              Start Your Free Trial
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-violet-500 to-purple-600">
              <Zap className="h-3 w-3 text-white" />
            </div>
            <span className="font-semibold text-sm">GrowthAgent</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; 2026 GrowthAgent. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
