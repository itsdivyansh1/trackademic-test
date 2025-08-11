"use client";

import type React from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Trophy,
  Calendar,
  FileText,
} from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

function StatsCard({ title, value, description, icon, trend }: StatsCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
        {trend && (
          <div className="flex items-center pt-1">
            {trend.isPositive ? (
              <TrendingUp className="h-4 w-4 text-green-600" />
            ) : (
              <TrendingDown className="h-4 w-4 text-red-600" />
            )}
            <span
              className={`text-xs ml-1 ${
                trend.isPositive ? "text-green-600" : "text-red-600"
              }`}
            >
              {trend.value}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface DashboardStatsProps {
  userRole: "student" | "faculty";
}

export default function DashboardStats({ userRole }: DashboardStatsProps) {
  const facultyStats = [
    {
      title: "Total Students",
      value: "1,234",
      description: "Active students in system",
      icon: <Users className="h-4 w-4 text-muted-foreground" />,
      trend: { value: "+12%", isPositive: true },
    },
    {
      title: "Pending Approvals",
      value: "23",
      description: "Achievements awaiting review",
      icon: <FileText className="h-4 w-4 text-muted-foreground" />,
      trend: { value: "-5%", isPositive: false },
    },
    {
      title: "This Month",
      value: "156",
      description: "New achievements submitted",
      icon: <Trophy className="h-4 w-4 text-muted-foreground" />,
      trend: { value: "+23%", isPositive: true },
    },
    {
      title: "Upcoming Events",
      value: "8",
      description: "Events scheduled this month",
      icon: <Calendar className="h-4 w-4 text-muted-foreground" />,
    },
  ];

  const studentStats = [
    {
      title: "My Achievements",
      value: "12",
      description: "Total verified achievements",
      icon: <Trophy className="h-4 w-4 text-muted-foreground" />,
      trend: { value: "+2", isPositive: true },
    },
    {
      title: "Pending Review",
      value: "3",
      description: "Awaiting faculty approval",
      icon: <FileText className="h-4 w-4 text-muted-foreground" />,
    },
    {
      title: "Events Attended",
      value: "8",
      description: "This academic year",
      icon: <Calendar className="h-4 w-4 text-muted-foreground" />,
      trend: { value: "+3", isPositive: true },
    },
    {
      title: "Skill Score",
      value: "85%",
      description: "Based on achievements",
      icon: <TrendingUp className="h-4 w-4 text-muted-foreground" />,
      trend: { value: "+5%", isPositive: true },
    },
  ];

  const stats = userRole === "faculty" ? facultyStats : studentStats;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <StatsCard key={index} {...stat} />
      ))}
    </div>
  );
}
