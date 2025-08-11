"use client";

import type * as React from "react";
import { useAuth } from "../contexts/auth-context";
import {
  BookOpen,
  Trophy,
  Calendar,
  TrendingUp,
  FileText,
  Brain,
  User,
  LogOut,
  Settings,
  Bell,
  GraduationCap,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";

interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
  activeView: string;
  setActiveView: (view: string) => void;
}

export function AppSidebar({
  activeView,
  setActiveView,
  ...props
}: AppSidebarProps) {
  const { user, logout } = useAuth();

  // Navigation items based on user role
  const facultyNavigation = [
    {
      title: "Overview",
      items: [
        {
          title: "Dashboard",
          url: "dashboard",
          icon: TrendingUp,
        },
        {
          title: "Research",
          url: "research",
          icon: BookOpen,
        },
        {
          title: "Achievements",
          url: "achievements",
          icon: Trophy,
          badge: "3",
        },
      ],
    },
    {
      title: "Management",
      items: [
        {
          title: "Form Builder",
          url: "forms",
          icon: FileText,
          badge: "Faculty Only",
        },
        {
          title: "Events",
          url: "events",
          icon: Calendar,
        },
        {
          title: "AI Tools",
          url: "ai",
          icon: Brain,
          badge: "Beta",
        },
      ],
    },
  ];

  const studentNavigation = [
    {
      title: "Overview",
      items: [
        {
          title: "Dashboard",
          url: "dashboard",
          icon: TrendingUp,
        },
        {
          title: "My Achievements",
          url: "achievements",
          icon: Trophy,
          badge: "5",
        },
        {
          title: "Research",
          url: "research",
          icon: BookOpen,
        },
      ],
    },
    {
      title: "Activities",
      items: [
        {
          title: "Events",
          url: "events",
          icon: Calendar,
        },
        {
          title: "AI Tools",
          url: "ai",
          icon: Brain,
          badge: "Beta",
        },
      ],
    },
  ];

  const navigation =
    user?.role === "faculty" ? facultyNavigation : studentNavigation;

  const getUserInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center gap-2 px-2 py-1">
              <div className="flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-primary" />
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold">Research Tracker</span>
                <span className="text-xs text-muted-foreground capitalize">
                  {user?.role} Portal
                </span>
              </div>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {navigation.map((section) => (
          <SidebarGroup key={section.title}>
            <SidebarGroupLabel>{section.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={activeView === item.url}
                      onClick={() => setActiveView(item.url)}
                    >
                      <button className="w-full">
                        <item.icon />
                        <span>{item.title}</span>
                        {item.badge && (
                          <Badge
                            variant={
                              item.badge === "Faculty Only"
                                ? "destructive"
                                : "secondary"
                            }
                            className="ml-auto text-xs"
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </button>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                >
                  <Avatar className="h-8 w-8 rounded-lg">
                    <AvatarImage
                      src="/placeholder.svg?height=32&width=32"
                      alt={user?.name}
                    />
                    <AvatarFallback className="rounded-lg">
                      {user?.name ? getUserInitials(user.name) : "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-semibold">{user?.name}</span>
                    <span className="truncate text-xs text-muted-foreground">
                      {user?.role === "faculty"
                        ? user?.designation
                        : user?.year}
                    </span>
                  </div>
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
                side="bottom"
                align="end"
                sideOffset={4}
              >
                <DropdownMenuLabel className="p-0 font-normal">
                  <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <Avatar className="h-8 w-8 rounded-lg">
                      <AvatarImage
                        src="/placeholder.svg?height=32&width=32"
                        alt={user?.name}
                      />
                      <AvatarFallback className="rounded-lg">
                        {user?.name ? getUserInitials(user.name) : "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-semibold">
                        {user?.name}
                      </span>
                      <span className="truncate text-xs text-muted-foreground">
                        {user?.email}
                      </span>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Bell className="mr-2 h-4 w-4" />
                  Notifications
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
