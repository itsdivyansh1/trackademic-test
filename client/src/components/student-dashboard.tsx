"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Trophy,
  Target,
  Calendar,
  TrendingUp,
  Plus,
  Star,
  Award,
  BookOpen,
} from "lucide-react";
import DashboardStats from "./dashboard-stats";

export default function StudentDashboard() {
  const recentAchievements = [
    {
      id: 1,
      title: "Winner - National Coding Championship 2024",
      category: "Technical Competition",
      date: "2024-01-15",
      status: "Approved",
      points: 100,
    },
    {
      id: 2,
      title: "Best Paper Award - IEEE Conference",
      category: "Research",
      date: "2024-01-10",
      status: "Pending Review",
      points: 80,
    },
    {
      id: 3,
      title: "Volunteer at Community Service",
      category: "Social Service",
      date: "2024-01-05",
      status: "Approved",
      points: 50,
    },
  ];

  const skillProgress = [
    { skill: "Python Programming", level: 85, category: "Technical" },
    { skill: "Leadership", level: 70, category: "Soft Skills" },
    { skill: "Research", level: 60, category: "Academic" },
    { skill: "Communication", level: 75, category: "Soft Skills" },
    { skill: "Project Management", level: 55, category: "Professional" },
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: "AI/ML Workshop",
      date: "2024-01-25",
      time: "10:00 AM",
      location: "Computer Lab A",
      registered: true,
    },
    {
      id: 2,
      title: "Industry Expert Seminar",
      date: "2024-01-30",
      time: "2:00 PM",
      location: "Seminar Hall",
      registered: false,
    },
    {
      id: 3,
      title: "Annual Tech Fest",
      date: "2024-02-15",
      time: "9:00 AM",
      location: "Main Auditorium",
      registered: true,
    },
  ];

  const goals = [
    {
      id: 1,
      title: "Complete 5 Technical Certifications",
      progress: 60,
      target: "March 2024",
      category: "Academic",
    },
    {
      id: 2,
      title: "Participate in 3 Hackathons",
      progress: 33,
      target: "June 2024",
      category: "Competition",
    },
    {
      id: 3,
      title: "Publish Research Paper",
      progress: 80,
      target: "April 2024",
      category: "Research",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "default";
      case "Pending Review":
        return "secondary";
      case "Rejected":
        return "destructive";
      default:
        return "secondary";
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Student Dashboard</h1>
          <p className="text-muted-foreground">
            Track your achievements and academic progress
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Achievement
        </Button>
      </div>

      {/* Stats Overview */}
      <DashboardStats userRole="student" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="achievements" className="space-y-6">
            <TabsList>
              <TabsTrigger value="achievements">
                Recent Achievements
              </TabsTrigger>
              <TabsTrigger value="goals">My Goals</TabsTrigger>
              <TabsTrigger value="events">Upcoming Events</TabsTrigger>
            </TabsList>

            <TabsContent value="achievements">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5" />
                    Recent Achievements
                  </CardTitle>
                  <CardDescription>
                    Your latest submitted achievements
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentAchievements.map((achievement) => (
                      <div
                        key={achievement.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover:shadow-sm transition-shadow"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <Award className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-sm">
                              {achievement.title}
                            </h3>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {achievement.category}
                              </Badge>
                              <span className="text-xs text-muted-foreground">
                                {new Date(
                                  achievement.date
                                ).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={getStatusColor(achievement.status)}>
                            {achievement.status}
                          </Badge>
                          <div className="text-right">
                            <div className="text-sm font-medium">
                              {achievement.points} pts
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="goals">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    My Goals
                  </CardTitle>
                  <CardDescription>
                    Track your academic and personal goals
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {goals.map((goal) => (
                      <div key={goal.id} className="space-y-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-semibold">{goal.title}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {goal.category}
                              </Badge>
                              <span className="text-xs text-muted-foreground">
                                Target: {goal.target}
                              </span>
                            </div>
                          </div>
                          <span className="text-sm font-medium">
                            {goal.progress}%
                          </span>
                        </div>
                        <Progress value={goal.progress} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="events">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Upcoming Events
                  </CardTitle>
                  <CardDescription>
                    Events you can participate in
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingEvents.map((event) => (
                      <div
                        key={event.id}
                        className="flex items-center justify-between p-4 border rounded-lg"
                      >
                        <div>
                          <h3 className="font-semibold">{event.title}</h3>
                          <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                            <span>
                              {new Date(event.date).toLocaleDateString()}
                            </span>
                            <span>{event.time}</span>
                            <span>{event.location}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {event.registered ? (
                            <Badge variant="default">Registered</Badge>
                          ) : (
                            <Button size="sm">Register</Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Skill Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Skill Progress
              </CardTitle>
              <CardDescription>
                Your skill development over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {skillProgress.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{skill.skill}</span>
                      <span className="text-sm text-muted-foreground">
                        {skill.level}%
                      </span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                    <Badge variant="outline" className="text-xs">
                      {skill.category}
                    </Badge>
                  </div>
                ))}
              </div>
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
                <Plus className="mr-2 h-4 w-4" />
                Submit Achievement
              </Button>
              <Button
                className="w-full justify-start bg-transparent"
                variant="outline"
              >
                <BookOpen className="mr-2 h-4 w-4" />
                View All Achievements
              </Button>
              <Button
                className="w-full justify-start bg-transparent"
                variant="outline"
              >
                <Calendar className="mr-2 h-4 w-4" />
                Browse Events
              </Button>
              <Button
                className="w-full justify-start bg-transparent"
                variant="outline"
              >
                <Star className="mr-2 h-4 w-4" />
                Set New Goal
              </Button>
            </CardContent>
          </Card>

          {/* Achievement Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Achievement Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Total Points</span>
                  <span className="font-medium">1,250</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Rank in Department</span>
                  <span className="font-medium">#12</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Completion Rate</span>
                  <span className="font-medium">85%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
