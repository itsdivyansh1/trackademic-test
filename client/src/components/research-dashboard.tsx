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
  BookOpen,
  Users,
  Calendar,
  TrendingUp,
  Plus,
  Eye,
  Download,
} from "lucide-react";

export default function ResearchDashboard() {
  const researchProjects = [
    {
      id: 1,
      title: "AI-Powered Smart City Infrastructure",
      description:
        "Developing intelligent systems for urban planning and management using machine learning algorithms.",
      status: "Active",
      progress: 75,
      team: ["Dr. Sarah Johnson", "Alex Kumar", "Priya Patel"],
      startDate: "2023-09-01",
      expectedEnd: "2024-08-31",
      funding: "$50,000",
      publications: 2,
      category: "Artificial Intelligence",
    },
    {
      id: 2,
      title: "Sustainable Energy Solutions for Rural Areas",
      description:
        "Research on renewable energy systems and their implementation in remote communities.",
      status: "Planning",
      progress: 25,
      team: ["Dr. Michael Chen", "Rahul Sharma", "Lisa Wang"],
      startDate: "2024-01-15",
      expectedEnd: "2024-12-15",
      funding: "$75,000",
      publications: 0,
      category: "Environmental Science",
    },
    {
      id: 3,
      title: "Blockchain in Healthcare Data Management",
      description:
        "Exploring secure and decentralized approaches to managing patient data using blockchain technology.",
      status: "Completed",
      progress: 100,
      team: ["Dr. Emily Rodriguez", "John Doe", "Maria Garcia"],
      startDate: "2023-01-01",
      expectedEnd: "2023-12-31",
      funding: "$40,000",
      publications: 3,
      category: "Computer Science",
    },
  ];

  const publications = [
    {
      id: 1,
      title: "Machine Learning Approaches for Urban Traffic Optimization",
      authors: ["Dr. Sarah Johnson", "Alex Kumar"],
      journal: "IEEE Transactions on Intelligent Transportation Systems",
      year: 2024,
      citations: 15,
      status: "Published",
    },
    {
      id: 2,
      title: "Renewable Energy Integration in Smart Grids",
      authors: ["Dr. Michael Chen", "Rahul Sharma"],
      journal: "Energy Policy",
      year: 2024,
      citations: 8,
      status: "Under Review",
    },
    {
      id: 3,
      title: "Blockchain Security in Healthcare Systems",
      authors: ["Dr. Emily Rodriguez", "John Doe"],
      journal: "Journal of Medical Internet Research",
      year: 2023,
      citations: 23,
      status: "Published",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "default";
      case "Planning":
        return "secondary";
      case "Completed":
        return "outline";
      case "Published":
        return "default";
      case "Under Review":
        return "secondary";
      default:
        return "secondary";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Research Dashboard</h2>
          <p className="text-muted-foreground">
            Track research projects, publications, and collaborations
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Project
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Projects
            </CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">
              2 in progress, 1 planning
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Publications</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">
              3 published, 2 under review
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Citations
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">46</div>
            <p className="text-xs text-muted-foreground">+12 this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Funding</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$165K</div>
            <p className="text-xs text-muted-foreground">Across all projects</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="projects" className="space-y-6">
        <TabsList>
          <TabsTrigger value="projects">Research Projects</TabsTrigger>
          <TabsTrigger value="publications">Publications</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-4">
          {researchProjects.map((project) => (
            <Card key={project.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{project.title}</CardTitle>
                    <CardDescription className="mt-2">
                      {project.description}
                    </CardDescription>
                  </div>
                  <Badge variant={getStatusColor(project.status)}>
                    {project.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-muted-foreground">
                        Category:
                      </span>
                      <p className="mt-1">{project.category}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">
                        Funding:
                      </span>
                      <p className="mt-1">{project.funding}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">
                        Duration:
                      </span>
                      <p className="mt-1">
                        {new Date(project.startDate).toLocaleDateString()} -{" "}
                        {new Date(project.expectedEnd).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">
                        Publications:
                      </span>
                      <p className="mt-1">{project.publications}</p>
                    </div>
                  </div>

                  {/* Team Members */}
                  <div>
                    <span className="font-medium text-muted-foreground text-sm">
                      Team Members:
                    </span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {project.team.map((member, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="text-xs"
                        >
                          {member}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-end gap-2 pt-2">
                    <Button variant="outline" size="sm">
                      <Eye className="mr-2 h-4 w-4" />
                      View Details
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      Export
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="publications" className="space-y-4">
          {publications.map((publication) => (
            <Card key={publication.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-lg">
                      {publication.title}
                    </CardTitle>
                    <CardDescription className="mt-2">
                      {publication.authors.join(", ")} • {publication.journal} •{" "}
                      {publication.year}
                    </CardDescription>
                  </div>
                  <Badge variant={getStatusColor(publication.status)}>
                    {publication.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <div className="text-sm text-muted-foreground">
                    Citations:{" "}
                    <span className="font-medium">{publication.citations}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="mr-2 h-4 w-4" />
                      View
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="analytics">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Research Areas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Artificial Intelligence</span>
                    <Badge variant="secondary">40%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Environmental Science</span>
                    <Badge variant="secondary">30%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Computer Science</span>
                    <Badge variant="secondary">30%</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Publication Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <TrendingUp className="mx-auto h-12 w-12 mb-4" />
                  <p>Publication analytics coming soon</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
