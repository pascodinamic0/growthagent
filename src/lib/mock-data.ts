// Mock data for the Autonomous Growth Agent prototype

export const mockUser = {
  id: "usr_1",
  email: "sarah@growthagent.ai",
  name: "Sarah Mitchell",
  avatar: null,
  subscription_tier: "pro" as const,
  created_at: "2025-11-15",
};

export const mockAccounts = [
  {
    id: "acc_1",
    user_id: "usr_1",
    platform: "instagram" as const,
    username: "@sarahmitchell.co",
    followers: 12400,
    connected: true,
    avatar: null,
  },
  {
    id: "acc_2",
    user_id: "usr_1",
    platform: "linkedin" as const,
    username: "Sarah Mitchell",
    followers: 8200,
    connected: true,
    avatar: null,
  },
  {
    id: "acc_3",
    user_id: "usr_1",
    platform: "twitter" as const,
    username: "@sarahm_growth",
    followers: 5600,
    connected: true,
    avatar: null,
  },
  {
    id: "acc_4",
    user_id: "usr_1",
    platform: "facebook" as const,
    username: "Sarah Mitchell Marketing",
    followers: 3100,
    connected: false,
    avatar: null,
  },
];

export const mockToneProfile = {
  id: "tone_1",
  user_id: "usr_1",
  tone_summary:
    "Conversational, authoritative, uses storytelling, occasional humor. Short punchy sentences mixed with longer reflective ones. Frequently asks rhetorical questions. Heavy use of first-person. Prefers emojis sparingly.",
  sample_posts: [
    "I spent 6 months building the wrong thing. Here's what I learned about listening to your customers instead of your ego.",
    "Hot take: You don't need a massive audience to build a profitable business. You need 100 true fans who trust you completely.",
    "Stop optimizing for likes. Start optimizing for saves and shares. That's where real growth happens.",
  ],
  created_at: "2025-12-01",
};

export const mockPosts = [
  {
    id: "post_1",
    account_id: "acc_1",
    platform: "instagram",
    content:
      "The biggest mistake I made in 2025? Trying to be everywhere at once. Here's the truth: you don't need 10 platforms. You need 1 that you absolutely crush. Focus beats fragmentation every single time.",
    hashtags: [
      "#MarketingTips",
      "#GrowthMindset",
      "#SocialMedia",
      "#BusinessGrowth",
      "#ContentStrategy",
    ],
    status: "published" as const,
    scheduled_time: "2026-02-10T09:00:00Z",
    published_time: "2026-02-10T09:00:00Z",
    engagement: {
      likes: 847,
      comments: 92,
      shares: 156,
      saves: 234,
      reach: 15200,
      engagement_score: 8.7,
    },
  },
  {
    id: "post_2",
    account_id: "acc_2",
    platform: "linkedin",
    content:
      "I asked 50 founders what they wish they knew before building their first product.\n\nThe #1 answer surprised me:\n\n\"Talk to 100 customers before writing a single line of code.\"\n\nNot 5. Not 10. One hundred.\n\nHere's why that number matters...",
    hashtags: ["#Startups", "#ProductDevelopment", "#Founders", "#CustomerDiscovery"],
    status: "scheduled" as const,
    scheduled_time: "2026-02-12T14:00:00Z",
    published_time: null,
    engagement: null,
  },
  {
    id: "post_3",
    account_id: "acc_3",
    platform: "twitter",
    content:
      "Unpopular opinion: The best marketing strategy is building something people actually want.\n\nNo amount of content will save a bad product.",
    hashtags: ["#Marketing", "#Startups"],
    status: "draft" as const,
    scheduled_time: null,
    published_time: null,
    engagement: null,
  },
  {
    id: "post_4",
    account_id: "acc_1",
    platform: "instagram",
    content:
      "3 content frameworks that 10x'd my engagement:\n\n1. The Contrarian Hook: Challenge conventional wisdom\n2. The Story Arc: Personal failure → lesson → triumph\n3. The Micro-Tutorial: One actionable tip in under 60 seconds\n\nWhich one will you try first?",
    hashtags: [
      "#ContentCreator",
      "#SocialMediaTips",
      "#EngagementStrategy",
      "#MarketingHacks",
    ],
    status: "published" as const,
    scheduled_time: "2026-02-08T11:00:00Z",
    published_time: "2026-02-08T11:00:00Z",
    engagement: {
      likes: 1203,
      comments: 145,
      shares: 289,
      saves: 412,
      reach: 22100,
      engagement_score: 9.2,
    },
  },
  {
    id: "post_5",
    account_id: "acc_1",
    platform: "instagram",
    content:
      "Your audience doesn't care about your product features. They care about how those features change their life. Lead with transformation, not specifications.",
    hashtags: ["#CopywritingTips", "#Marketing", "#BusinessAdvice"],
    status: "published" as const,
    scheduled_time: "2026-02-06T10:00:00Z",
    published_time: "2026-02-06T10:00:00Z",
    engagement: {
      likes: 634,
      comments: 58,
      shares: 98,
      saves: 187,
      reach: 11800,
      engagement_score: 7.4,
    },
  },
  {
    id: "post_6",
    account_id: "acc_2",
    platform: "linkedin",
    content:
      "I've reviewed 200+ marketing strategies this year. The ones that work share 3 traits:\n\n1. Consistency over intensity\n2. Depth over breadth\n3. Community over broadcasting\n\nSimple? Yes. Easy? Absolutely not.",
    hashtags: ["#MarketingStrategy", "#GrowthHacking", "#Leadership"],
    status: "scheduled" as const,
    scheduled_time: "2026-02-13T08:30:00Z",
    published_time: null,
    engagement: null,
  },
];

export const mockEngagementData = [
  { date: "Jan 15", likes: 320, comments: 45, shares: 67, saves: 89, reach: 5200 },
  { date: "Jan 22", likes: 480, comments: 62, shares: 88, saves: 120, reach: 7800 },
  { date: "Jan 29", likes: 590, comments: 78, shares: 105, saves: 156, reach: 9600 },
  { date: "Feb 05", likes: 634, comments: 58, shares: 98, saves: 187, reach: 11800 },
  { date: "Feb 08", likes: 1203, comments: 145, shares: 289, saves: 412, reach: 22100 },
  { date: "Feb 10", likes: 847, comments: 92, shares: 156, saves: 234, reach: 15200 },
];

export const mockDashboardStats = {
  totalPosts: 47,
  postsThisWeek: 8,
  avgEngagement: 8.1,
  engagementGrowth: 23.5,
  totalReach: 142000,
  reachGrowth: 18.2,
  scheduledPosts: 12,
  approvalRate: 94,
  timeSaved: "32h",
};

export const mockPostVariations = [
  {
    id: "var_1",
    content:
      "Most people think growth hacking is about tricks.\n\nIt's not.\n\nIt's about understanding human psychology deeply enough to create content that people can't help but share.\n\nHere are 5 psychological triggers I use in every post:",
    hashtags: ["#GrowthHacking", "#Psychology", "#ContentMarketing", "#SocialMedia", "#Marketing"],
    engagement_score_prediction: 8.9,
    hook_style: "Contrarian",
  },
  {
    id: "var_2",
    content:
      "I went from 500 to 50,000 followers in 6 months using ONE strategy:\n\nCreate content that makes people look smart when they share it.\n\nThat's it. That's the tweet.\n\n(Ok fine, here are the specifics...)",
    hashtags: [
      "#GrowthStrategy",
      "#SocialMediaGrowth",
      "#ContentCreation",
      "#DigitalMarketing",
    ],
    engagement_score_prediction: 9.3,
    hook_style: "Story-Driven",
  },
  {
    id: "var_3",
    content:
      "STOP posting motivational quotes.\n\nSTART posting:\n→ Behind-the-scenes failures\n→ Specific numbers and results\n→ Actionable frameworks\n→ Honest opinions\n\nYour audience craves authenticity, not inspiration.",
    hashtags: ["#ContentStrategy", "#AuthenticMarketing", "#SocialMediaTips", "#RealTalk"],
    engagement_score_prediction: 8.5,
    hook_style: "Direct Command",
  },
];

export const mockSchedule = [
  {
    id: "sch_1",
    date: "2026-02-11",
    time: "09:00",
    platform: "instagram",
    content: "The biggest mistake I made in 2025...",
    status: "published",
  },
  {
    id: "sch_2",
    date: "2026-02-12",
    time: "14:00",
    platform: "linkedin",
    content: "I asked 50 founders what they wish...",
    status: "scheduled",
  },
  {
    id: "sch_3",
    date: "2026-02-13",
    time: "08:30",
    platform: "linkedin",
    content: "I've reviewed 200+ marketing strategies...",
    status: "scheduled",
  },
  {
    id: "sch_4",
    date: "2026-02-13",
    time: "12:00",
    platform: "twitter",
    content: "Growth hack of the day: repurpose...",
    status: "scheduled",
  },
  {
    id: "sch_5",
    date: "2026-02-14",
    time: "10:00",
    platform: "instagram",
    content: "Valentine's Day special: Fall in love...",
    status: "scheduled",
  },
  {
    id: "sch_6",
    date: "2026-02-14",
    time: "15:00",
    platform: "linkedin",
    content: "Why B2B marketing needs more emotion...",
    status: "scheduled",
  },
  {
    id: "sch_7",
    date: "2026-02-15",
    time: "09:00",
    platform: "instagram",
    content: "Weekend wisdom: Your best content ideas...",
    status: "draft",
  },
  {
    id: "sch_8",
    date: "2026-02-16",
    time: "11:00",
    platform: "twitter",
    content: "Thread: 10 tools that changed my...",
    status: "draft",
  },
];

export const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for getting started",
    features: [
      "1 social account",
      "10 AI generations/day",
      "Basic analytics",
      "Manual scheduling",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "For growing creators and businesses",
    features: [
      "5 social accounts",
      "Unlimited AI generations",
      "Advanced analytics",
      "Semi-autopilot mode",
      "Tone learning engine",
      "Priority support",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Agency",
    price: "$99",
    period: "/month",
    description: "For teams managing multiple brands",
    features: [
      "Unlimited accounts",
      "Unlimited AI generations",
      "Full analytics suite",
      "Full autopilot mode",
      "Team collaboration",
      "White-label reports",
      "API access",
    ],
    cta: "Contact Sales",
    popular: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Custom solutions for large organizations",
    features: [
      "Everything in Agency",
      "White-label platform",
      "Custom AI training",
      "Dedicated account manager",
      "SLA guarantee",
      "Custom integrations",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export type Platform = "instagram" | "facebook" | "linkedin" | "twitter";

export const platformColors: Record<Platform, string> = {
  instagram: "#E1306C",
  facebook: "#1877F2",
  linkedin: "#0A66C2",
  twitter: "#1DA1F2",
};

export const platformNames: Record<Platform, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  linkedin: "LinkedIn",
  twitter: "X (Twitter)",
};
