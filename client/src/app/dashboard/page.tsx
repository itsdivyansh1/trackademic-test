"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Trophy,
  Calendar,
  TrendingUp,
  FileText,
  Brain,
  Zap,
} from "lucide-react";
import DashboardStats from "@/components/dashboard-stats";
import ResearchDashboard from "@/components/research-dashboard";
import AchievementHub from "@/components/achievement-hub";
import FormBuilder from "@/components/form-builder";
import EventCalendar from "@/components/event-calendar";
import AIFeatures from "@/components/ai-features";
import AuthPage from "@/components/auth-page";
import DashboardLayout from "@/components/dashboard-layout";

export default function HomePage() {
  const { user, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  return (
    <DashboardLayout>
      <div className="min-h-screen">
        <div className="container mx-auto p-6">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">
              Research Achievement Tracker
            </h1>
            <p className="text-lg">
              Comprehensive platform for tracking research, publications, and
              achievements
            </p>
          </div>

          {/* Quick Stats */}
          <DashboardStats />

          {/* Main Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-8">
            <TabsList className="grid w-full grid-cols-6 mb-6">
              <TabsTrigger
                value="dashboard"
                className="flex items-center gap-2"
              >
                <TrendingUp className="h-4 w-4" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="research" className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                Research
              </TabsTrigger>
              <TabsTrigger
                value="achievements"
                className="flex items-center gap-2"
              >
                <Trophy className="h-4 w-4" />
                Achievements
              </TabsTrigger>
              <TabsTrigger value="forms" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Form Builder
              </TabsTrigger>
              <TabsTrigger value="events" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Events
              </TabsTrigger>
              <TabsTrigger value="ai" className="flex items-center gap-2">
                <Brain className="h-4 w-4" />
                AI Tools
              </TabsTrigger>
            </TabsList>

            <TabsContent value="dashboard">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Activity */}
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-yellow-500" />
                      Recent Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      {
                        type: "publication",
                        title: "AI in Healthcare submitted to IEEE",
                        time: "2 hours ago",
                        status: "pending",
                      },
                      {
                        type: "achievement",
                        title: "Student won coding competition",
                        time: "5 hours ago",
                        status: "approved",
                      },
                      {
                        type: "grant",
                        title: "DST Grant proposal submitted",
                        time: "1 day ago",
                        status: "submitted",
                      },
                      {
                        type: "conference",
                        title: "ICML 2024 presentation added",
                        time: "2 days ago",
                        status: "completed",
                      },
                    ].map((activity, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-3 rounded-lg"
                      >
                        <div>
                          <p className="font-medium text-sm">
                            {activity.title}
                          </p>
                          <p className="text-xs">{activity.time}</p>
                        </div>
                        <Badge
                          variant={
                            activity.status === "approved"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {activity.status}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button
                      className="w-full justify-start bg-transparent"
                      variant="outline"
                    >
                      <BookOpen className="mr-2 h-4 w-4" />
                      Add Publication
                    </Button>
                    <Button
                      className="w-full justify-start bg-transparent"
                      variant="outline"
                    >
                      <Trophy className="mr-2 h-4 w-4" />
                      Submit Achievement
                    </Button>
                    <Button
                      className="w-full justify-start bg-transparent"
                      variant="outline"
                    >
                      <FileText className="mr-2 h-4 w-4" />
                      Create Form
                    </Button>
                    <Button
                      className="w-full justify-start bg-transparent"
                      variant="outline"
                    >
                      <Calendar className="mr-2 h-4 w-4" />
                      Schedule Event
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="research">
              <ResearchDashboard />
            </TabsContent>

            <TabsContent value="achievements">
              <AchievementHub />
            </TabsContent>

            <TabsContent value="forms">
              <FormBuilder />
            </TabsContent>

            <TabsContent value="events">
              <EventCalendar />
            </TabsContent>

            <TabsContent value="ai">
              <AIFeatures />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </DashboardLayout>
  );
}
