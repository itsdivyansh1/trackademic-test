"use client";

import { useState } from "react";
import { useAuth } from "../contexts/auth-context";
import { AppSidebar } from "./app-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import ResearchDashboard from "./research-dashboard";
import AchievementHub from "./achievement-hub";
import FormBuilder from "./form-builder";
import EventCalendar from "./event-calendar";
import AIFeatures from "./ai-features";
import StudentDashboard from "./student-dashboard";
import FacultyDashboard from "./faculty-dashboard";

export default function DashboardLayout() {
  const { user } = useAuth();
  const [activeView, setActiveView] = useState("dashboard");

  const renderContent = () => {
    switch (activeView) {
      case "dashboard":
        return user?.role === "faculty" ? (
          <FacultyDashboard />
        ) : (
          <StudentDashboard />
        );
      case "research":
        return <ResearchDashboard />;
      case "achievements":
        return <AchievementHub />;
      case "forms":
        return user?.role === "faculty" ? (
          <FormBuilder />
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            Access Denied
          </div>
        );
      case "events":
        return <EventCalendar />;
      case "ai":
        return <AIFeatures />;
      default:
        return user?.role === "faculty" ? (
          <FacultyDashboard />
        ) : (
          <StudentDashboard />
        );
    }
  };

  const getBreadcrumbTitle = () => {
    switch (activeView) {
      case "dashboard":
        return "Dashboard";
      case "research":
        return "Research";
      case "achievements":
        return "Achievements";
      case "forms":
        return "Form Builder";
      case "events":
        return "Events";
      case "ai":
        return "AI Tools";
      default:
        return "Dashboard";
    }
  };

  return (
    <SidebarProvider>
      <AppSidebar activeView={activeView} setActiveView={setActiveView} />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="#">Research Tracker</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>{getBreadcrumbTitle()}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min p-6">
            {renderContent()}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
