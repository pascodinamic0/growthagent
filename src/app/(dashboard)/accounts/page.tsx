"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Instagram,
  Linkedin,
  Twitter,
  Facebook,
  Plus,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Users,
  RefreshCw,
} from "lucide-react";
import { mockAccounts } from "@/lib/mock-data";
import { useState } from "react";

const platformConfig: Record<
  string,
  { icon: React.ElementType; gradient: string; name: string }
> = {
  instagram: {
    icon: Instagram,
    gradient: "from-pink-500 via-red-500 to-orange-400",
    name: "Instagram",
  },
  linkedin: {
    icon: Linkedin,
    gradient: "from-blue-600 to-blue-700",
    name: "LinkedIn",
  },
  twitter: {
    icon: Twitter,
    gradient: "from-gray-800 to-black",
    name: "X (Twitter)",
  },
  facebook: {
    icon: Facebook,
    gradient: "from-blue-500 to-blue-600",
    name: "Facebook",
  },
};

export default function AccountsPage() {
  const [accounts, setAccounts] = useState(mockAccounts);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Connected Accounts</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage your social media connections
          </p>
        </div>
        <Button className="gap-2 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700">
          <Plus className="h-4 w-4" />
          Connect Account
        </Button>
      </div>

      {/* Account Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {accounts.filter((a) => a.connected).length}
                </div>
                <p className="text-xs text-muted-foreground">Connected</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {accounts
                    .reduce((sum, a) => sum + a.followers, 0)
                    .toLocaleString()}
                </div>
                <p className="text-xs text-muted-foreground">Total Followers</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50">
                <RefreshCw className="h-5 w-5 text-violet-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">4</div>
                <p className="text-xs text-muted-foreground">Platforms Available</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Account Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {accounts.map((account) => {
          const config = platformConfig[account.platform];
          const Icon = config.icon;
          return (
            <Card key={account.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${config.gradient} text-white`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{config.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {account.username}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant={account.connected ? "default" : "secondary"}
                    className={
                      account.connected
                        ? "bg-green-100 text-green-700 hover:bg-green-100"
                        : "bg-orange-100 text-orange-700"
                    }
                  >
                    {account.connected ? "Connected" : "Disconnected"}
                  </Badge>
                </div>

                <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3 mb-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Followers</p>
                    <p className="text-lg font-semibold">
                      {account.followers.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Auto-publish</p>
                    <Switch
                      checked={account.connected}
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  {account.connected ? (
                    <>
                      <Button variant="outline" size="sm" className="flex-1 gap-1.5 text-xs">
                        <ExternalLink className="h-3 w-3" />
                        View Profile
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 gap-1.5 text-xs">
                        <RefreshCw className="h-3 w-3" />
                        Refresh Token
                      </Button>
                    </>
                  ) : (
                    <Button
                      size="sm"
                      className="flex-1 gap-1.5 text-xs bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700"
                    >
                      <Plus className="h-3 w-3" />
                      Reconnect
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Add New Platform */}
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted mb-4">
            <Plus className="h-5 w-5 text-muted-foreground" />
          </div>
          <h3 className="font-semibold mb-1">Connect a new platform</h3>
          <p className="text-sm text-muted-foreground text-center max-w-sm mb-4">
            Add another social media account to manage all your content from one place.
          </p>
          <Button variant="outline" className="gap-2">
            <Plus className="h-4 w-4" />
            Add Platform
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
