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
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Plus,
  Filter,
  QrCode,
} from "lucide-react";

export default function EventCalendar() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const events = [
    {
      id: 1,
      title: "AI/ML Workshop",
      description: "Hands-on workshop on machine learning fundamentals",
      date: "2024-01-25",
      time: "10:00 AM - 4:00 PM",
      location: "Computer Lab A",
      organizer: "CSE Department",
      attendees: 45,
      maxAttendees: 50,
      status: "Open for Registration",
      type: "Workshop",
    },
    {
      id: 2,
      title: "Annual Tech Fest",
      description:
        "College technical festival with competitions and exhibitions",
      date: "2024-02-15",
      time: "9:00 AM - 6:00 PM",
      location: "Main Auditorium",
      organizer: "Student Council",
      attendees: 200,
      maxAttendees: 300,
      status: "Registration Closed",
      type: "Festival",
    },
    {
      id: 3,
      title: "Industry Expert Seminar",
      description: "Seminar on emerging trends in software development",
      date: "2024-01-30",
      time: "2:00 PM - 4:00 PM",
      location: "Seminar Hall",
      organizer: "IT Department",
      attendees: 25,
      maxAttendees: 100,
      status: "Open for Registration",
      type: "Seminar",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Event Management</h2>
          <p className="text-muted-foreground">
            Manage college events and track attendance
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Create Event
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar View */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Calendar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Mini Calendar Placeholder */}
              <div className="text-center py-8 text-muted-foreground">
                <Calendar className="mx-auto h-16 w-16 mb-4" />
                <p className="text-sm">Interactive calendar view</p>
                <p className="text-xs text-muted-foreground">Coming soon</p>
              </div>

              {/* Quick Stats */}
              <div className="space-y-2 pt-4 border-t">
                <div className="flex justify-between text-sm">
                  <span>This Week</span>
                  <span className="font-medium">3 events</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>This Month</span>
                  <span className="font-medium">12 events</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Total Attendees</span>
                  <span className="font-medium">270</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Events List */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
            <CardDescription>
              Manage event registrations and attendance
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {events.map((event) => (
              <div
                key={event.id}
                className="border rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">
                      {event.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-2">
                      {event.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-2">
                      <Badge
                        variant={
                          event.status === "Open for Registration"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {event.status}
                      </Badge>
                      <Badge variant="outline">{event.type}</Badge>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>{new Date(event.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>
                      {event.attendees}/{event.maxAttendees}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="text-sm text-muted-foreground">
                    Organized by{" "}
                    <span className="font-medium">{event.organizer}</span>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <QrCode className="mr-2 h-4 w-4" />
                      QR Code
                    </Button>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                    {event.status === "Open for Registration" && (
                      <Button size="sm">Register</Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Event Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Attendance Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              <Calendar className="mx-auto h-12 w-12 mb-4" />
              <p>Attendance analytics</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Popular Event Types</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">Workshops</span>
                <Badge variant="secondary">45%</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Seminars</span>
                <Badge variant="secondary">30%</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Festivals</span>
                <Badge variant="secondary">25%</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              className="w-full justify-start bg-transparent"
              variant="outline"
            >
              <Plus className="mr-2 h-4 w-4" />
              Create Event
            </Button>
            <Button
              className="w-full justify-start bg-transparent"
              variant="outline"
            >
              <QrCode className="mr-2 h-4 w-4" />
              Generate QR Code
            </Button>
            <Button
              className="w-full justify-start bg-transparent"
              variant="outline"
            >
              <Users className="mr-2 h-4 w-4" />
              View Attendees
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
