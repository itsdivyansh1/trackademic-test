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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Trophy,
  FileText,
  Calendar,
  TrendingUp,
  Clock,
  CheckCircle,
  Plus,
} from "lucide-react";
import DashboardStats from "./dashboard-stats";

export default function FacultyDashboard() {
  const pendingApprovals = [
    {
      id: 1,
      student: "Rahul Sharma",
      achievement: "Winner - National Coding Championship 2024",
      category: "Technical Competition",
      submittedDate: "2024-01-15",
      priority: "High",
    },
    {
      id: 2,
      student: "Priya Patel",
      achievement: "Best Paper Award - IEEE Conference",
      category: "Research",
      submittedDate: "2024-01-14",
      priority: "Medium",
    },
    {
      id: 3,
      student: "Arjun Kumar",
      achievement: "Internship at Tesla Motors",
      category: "Internship",
      submittedDate: "2024-01-13",
      priority: "Low",
    },
  ];

  const recentActivities = [
    {
      id: 1,
      action: "Approved achievement",
      student: "Sarah Johnson",
      achievement: "Google Summer of Code 2024",
      time: "2 hours ago",
    },
    {
      id: 2,
      action: "Created new form",
      form: "Research Publication Form",
      time: "5 hours ago",
    },
    {
      id: 3,
      action: "Rejected achievement",
      student: "Mike Chen",
      achievement: "Hackathon Participation",
      reason: "Insufficient proof",
      time: "1 day ago",
    },
  ];

  const quickActions = [
    {
      title: "Review Achievements",
      description: "23 pending approvals",
      icon: <Trophy className="h-5 w-5" />,
      action: "Review Now",
      color: "bg-yellow-500",
    },
    {
      title: "Create Form",
      description: "Build new achievement form",
      icon: <FileText className="h-5 w-5" />,
      action: "Create",
      color: "bg-blue-500",
    },
    {
      title: "Manage Events",
      description: "8 upcoming events",
      icon: <Calendar className="h-5 w-5" />,
      action: "Manage",
      color: "bg-green-500",
    },
    {
      title: "View Analytics",
      description: "Department insights",
      icon: <TrendingUp className="h-5 w-5" />,
      action: "View",
      color: "bg-purple-500",
    },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "destructive";
      case "Medium":
        return "secondary";
      case "Low":
        return "outline";
      default:
        return "secondary";
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Faculty Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening in your department.
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Quick Action
        </Button>
      </div>

      {/* Stats Overview */}
      <DashboardStats userRole="faculty" />

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action, index) => (
          <Card
            key={index}
            className="hover:shadow-md transition-shadow cursor-pointer"
          >
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${action.color} text-white`}>
                  {action.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm">{action.title}</h3>
                  <p className="text-xs text-muted-foreground">
                    {action.description}
                  </p>
                </div>
              </div>
              <Button
                size="sm"
                className="w-full mt-3 bg-transparent"
                variant="outline"
              >
                {action.action}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="approvals" className="space-y-6">
        <TabsList>
          <TabsTrigger value="approvals">Pending Approvals</TabsTrigger>
          <TabsTrigger value="activity">Recent Activity</TabsTrigger>
          <TabsTrigger value="insights">Department Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="approvals">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Pending Approvals
              </CardTitle>
              <CardDescription>
                Achievement submissions waiting for your review
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingApprovals.map((approval) => (
                  <div
                    key={approval.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:shadow-sm transition-shadow"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{approval.student}</h3>
                        <Badge variant={getPriorityColor(approval.priority)}>
                          {approval.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {approval.achievement}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>Category: {approval.category}</span>
                        <span>
                          Submitted:{" "}
                          {new Date(
                            approval.submittedDate
                          ).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                      <Button variant="outline" size="sm">
                        Reject
                      </Button>
                      <Button size="sm">
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Approve
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Your recent actions and system updates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-start gap-3 p-3 border rounded-lg"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm">
                        <span className="font-medium">{activity.action}</span>
                        {activity.student && (
                          <>
                            {" "}
                            for{" "}
                            <span className="font-medium">
                              {activity.student}
                            </span>
                            {activity.achievement && (
                              <>: "{activity.achievement}"</>
                            )}
                          </>
                        )}
                        {activity.form && <>: "{activity.form}"</>}
                        {activity.reason && <> - {activity.reason}</>}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Department Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Total Achievements</span>
                    <span className="font-medium">234</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">This Month</span>
                    <span className="font-medium">45 (+18%)</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Average Processing Time</span>
                    <span className="font-medium">2.3 days</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Approval Rate</span>
                    <span className="font-medium">87%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Technical Competitions</span>
                    <Badge variant="secondary">45%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Sports</span>
                    <Badge variant="secondary">25%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Cultural Events</span>
                    <Badge variant="secondary">20%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Research</span>
                    <Badge variant="secondary">10%</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
