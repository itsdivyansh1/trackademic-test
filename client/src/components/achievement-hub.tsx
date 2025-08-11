"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Download,
  Plus,
  Trophy,
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react";

export default function AchievementHub() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const achievements = [
    {
      id: 1,
      student: "Rahul Sharma",
      studentId: "CSE001",
      department: "Computer Science",
      year: "3rd Year",
      category: "Technical Competition",
      title: "Winner - National Coding Championship 2024",
      description:
        "Secured 1st position in the national level coding competition with 500+ participants",
      date: "2024-01-15",
      status: "Approved",
      verificationStatus: "Verified",
      skills: ["Python", "Data Structures", "Algorithms", "Problem Solving"],
      proof: "certificate_coding_championship.pdf",
    },
    {
      id: 2,
      student: "Priya Patel",
      studentId: "ECE045",
      department: "Electronics",
      year: "2nd Year",
      category: "Research",
      title: "Best Paper Award - IEEE Conference",
      description:
        "Published research paper on IoT applications in smart cities",
      date: "2024-01-10",
      status: "Pending Review",
      verificationStatus: "AI Verified",
      skills: ["IoT", "Research", "Technical Writing", "Smart Cities"],
      proof: "research_paper_certificate.pdf",
    },
    {
      id: 3,
      student: "Arjun Kumar",
      studentId: "ME078",
      department: "Mechanical Engineering",
      year: "4th Year",
      category: "Internship",
      title: "Internship at Tesla Motors",
      description: "3-month internship in automotive engineering division",
      date: "2023-12-20",
      status: "Approved",
      verificationStatus: "Verified",
      skills: [
        "Automotive Engineering",
        "CAD",
        "Project Management",
        "Innovation",
      ],
      proof: "tesla_internship_certificate.pdf",
    },
  ];

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "technical", label: "Technical Competition" },
    { value: "cultural", label: "Cultural Competition" },
    { value: "sports", label: "Sports" },
    { value: "certification", label: "Certification" },
    { value: "internship", label: "Internship/Placement" },
    { value: "scholarship", label: "Scholarship" },
    { value: "research", label: "Research" },
    { value: "leadership", label: "Leadership Role" },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Approved":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "Pending Review":
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case "Rejected":
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center space-x-4 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search achievements, students, or skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Add Achievement
          </Button>
        </div>
      </div>

      <Tabs defaultValue="achievements" className="space-y-6">
        <TabsList>
          <TabsTrigger value="achievements">All Achievements</TabsTrigger>
          <TabsTrigger value="pending">Pending Review</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="achievements" className="space-y-4">
          {achievements.map((achievement) => (
            <Card
              key={achievement.id}
              className="hover:shadow-md transition-shadow"
            >
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Trophy className="h-5 w-5 text-yellow-600" />
                      <CardTitle className="text-lg">
                        {achievement.title}
                      </CardTitle>
                    </div>
                    <CardDescription className="text-sm">
                      <strong>{achievement.student}</strong> (
                      {achievement.studentId}) - {achievement.department},{" "}
                      {achievement.year}
                    </CardDescription>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(achievement.status)}
                      <Badge
                        variant={
                          achievement.status === "Approved"
                            ? "default"
                            : achievement.status === "Pending Review"
                            ? "secondary"
                            : "destructive"
                        }
                      >
                        {achievement.status}
                      </Badge>
                    </div>
                    {achievement.verificationStatus === "AI Verified" && (
                      <Badge variant="outline">AI Verified</Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-foreground">{achievement.description}</p>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-muted-foreground">
                        Category:
                      </span>
                      <p className="mt-1">{achievement.category}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">
                        Date:
                      </span>
                      <p className="mt-1">
                        {new Date(achievement.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">
                        Proof:
                      </span>
                      <p className="mt-1">
                        <Button variant="link" size="sm" className="p-0 h-auto">
                          View Certificate
                        </Button>
                      </p>
                    </div>
                  </div>

                  <div>
                    <span className="font-medium text-muted-foreground text-sm">
                      Skills Tagged:
                    </span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {achievement.skills.map((skill, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="text-xs"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                    {achievement.status === "Pending Review" && (
                      <>
                        <Button variant="outline" size="sm">
                          Reject
                        </Button>
                        <Button size="sm">Approve</Button>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="pending">
          <Card>
            <CardHeader>
              <CardTitle>Pending Review</CardTitle>
              <CardDescription>
                Achievements waiting for faculty approval
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <Clock className="mx-auto h-12 w-12 mb-4" />
                <p>2 achievements pending review</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Category Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Technical</span>
                    <span className="text-sm font-medium">45%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Sports</span>
                    <span className="text-sm font-medium">25%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Cultural</span>
                    <span className="text-sm font-medium">20%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Research</span>
                    <span className="text-sm font-medium">10%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Monthly Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <Trophy className="mx-auto h-12 w-12 mb-4" />
                  <p>Chart visualization coming soon</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Top Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {[
                    "Python",
                    "Problem Solving",
                    "Leadership",
                    "Communication",
                    "Teamwork",
                  ].map((skill, index) => (
                    <div
                      key={skill}
                      className="flex justify-between items-center"
                    >
                      <span className="text-sm">{skill}</span>
                      <Badge variant="secondary">{45 - index * 5}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
