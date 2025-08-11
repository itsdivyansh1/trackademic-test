"use client";

import type React from "react";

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
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Upload,
  Scan,
  Brain,
  Sparkles,
  FileText,
  ImageIcon,
  Zap,
} from "lucide-react";

export default function AIFeatures() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [extractedText, setExtractedText] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const simulateOCR = async () => {
    if (!selectedFile) return;

    setIsProcessing(true);
    // Simulate OCR processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setExtractedText(`Certificate of Achievement

This is to certify that John Doe has successfully completed the Advanced Machine Learning Workshop conducted by the Department of Computer Science.

Date: January 15, 2024
Duration: 40 hours
Grade: A+

Skills Acquired:
- Deep Learning
- Neural Networks
- TensorFlow
- Python Programming

Authorized by: Dr. Sarah Johnson
Department Head, Computer Science`);

    setIsProcessing(false);
  };

  const aiTools = [
    {
      title: "Certificate OCR",
      description: "Extract text from achievement certificates automatically",
      icon: <Scan className="h-6 w-6" />,
      status: "Active",
      accuracy: "95%",
    },
    {
      title: "Achievement Verification",
      description: "AI-powered verification of achievement authenticity",
      icon: <Brain className="h-6 w-6" />,
      status: "Beta",
      accuracy: "88%",
    },
    {
      title: "Skill Extraction",
      description: "Automatically identify and tag skills from descriptions",
      icon: <Sparkles className="h-6 w-6" />,
      status: "Active",
      accuracy: "92%",
    },
    {
      title: "Smart Categorization",
      description: "Automatically categorize achievements by type",
      icon: <FileText className="h-6 w-6" />,
      status: "Active",
      accuracy: "90%",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">AI Tools</h2>
          <p className="text-muted-foreground">
            Leverage AI to streamline achievement processing
          </p>
        </div>
        <Badge variant="secondary" className="text-sm">
          <Zap className="mr-1 h-3 w-3" />
          Beta
        </Badge>
      </div>

      {/* AI Tools Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {aiTools.map((tool, index) => (
          <Card key={index}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="text-primary">{tool.icon}</div>
                <Badge
                  variant={tool.status === "Active" ? "default" : "secondary"}
                  className="text-xs"
                >
                  {tool.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <h3 className="font-semibold text-sm mb-2">{tool.title}</h3>
              <p className="text-xs text-muted-foreground mb-3">
                {tool.description}
              </p>
              <div className="flex justify-between items-center text-xs">
                <span className="text-muted-foreground">Accuracy</span>
                <span className="font-medium">{tool.accuracy}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="ocr" className="space-y-6">
        <TabsList>
          <TabsTrigger value="ocr">Certificate OCR</TabsTrigger>
          <TabsTrigger value="verification">AI Verification</TabsTrigger>
          <TabsTrigger value="analytics">AI Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="ocr">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upload Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Upload Certificate
                </CardTitle>
                <CardDescription>
                  Upload an image of your certificate to extract text
                  automatically
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                  <ImageIcon className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                  <div className="space-y-2">
                    <p className="text-sm font-medium">
                      Drop your certificate here
                    </p>
                    <p className="text-xs text-muted-foreground">
                      or click to browse
                    </p>
                  </div>
                  <Input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileUpload}
                    className="mt-4"
                  />
                </div>

                {selectedFile && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Selected File:</p>
                    <div className="flex items-center gap-2 p-2 bg-muted rounded">
                      <FileText className="h-4 w-4" />
                      <span className="text-sm">{selectedFile.name}</span>
                    </div>
                  </div>
                )}

                <Button
                  onClick={simulateOCR}
                  disabled={!selectedFile || isProcessing}
                  className="w-full"
                >
                  {isProcessing ? (
                    <>
                      <Scan className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Scan className="mr-2 h-4 w-4" />
                      Extract Text
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Results Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Extracted Text
                </CardTitle>
                <CardDescription>
                  AI-extracted text from your certificate
                </CardDescription>
              </CardHeader>
              <CardContent>
                {extractedText ? (
                  <div className="space-y-4">
                    <Textarea
                      value={extractedText}
                      onChange={(e) => setExtractedText(e.target.value)}
                      className="min-h-[300px]"
                      placeholder="Extracted text will appear here..."
                    />
                    <div className="flex gap-2">
                      <Button size="sm">
                        <Sparkles className="mr-2 h-4 w-4" />
                        Auto-fill Form
                      </Button>
                      <Button variant="outline" size="sm">
                        Copy Text
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <Scan className="mx-auto h-12 w-12 mb-4" />
                    <p>Upload a certificate to see extracted text here</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="verification">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                AI Verification System
              </CardTitle>
              <CardDescription>
                Automated verification of achievement authenticity using AI
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Verification Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">156</div>
                    <div className="text-sm text-muted-foreground">
                      Verified
                    </div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">23</div>
                    <div className="text-sm text-muted-foreground">Pending</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">8</div>
                    <div className="text-sm text-muted-foreground">Flagged</div>
                  </div>
                </div>

                {/* Verification Process */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Verification Process</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-medium">
                        1
                      </div>
                      <div>
                        <p className="font-medium">Document Analysis</p>
                        <p className="text-sm text-muted-foreground">
                          AI analyzes certificate format, fonts, and layout
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-medium">
                        2
                      </div>
                      <div>
                        <p className="font-medium">Institution Verification</p>
                        <p className="text-sm text-muted-foreground">
                          Cross-reference with known institution databases
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-medium">
                        3
                      </div>
                      <div>
                        <p className="font-medium">Content Validation</p>
                        <p className="text-sm text-muted-foreground">
                          Validate achievement details and authenticity markers
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>AI Processing Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Documents Processed</span>
                    <span className="font-medium">1,247</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Average Processing Time</span>
                    <span className="font-medium">2.3s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Accuracy Rate</span>
                    <span className="font-medium">94.2%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Time Saved</span>
                    <span className="font-medium">156 hours</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Popular Skills Detected</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    "Python Programming",
                    "Machine Learning",
                    "Data Analysis",
                    "Web Development",
                    "Project Management",
                  ].map((skill, index) => (
                    <div
                      key={skill}
                      className="flex justify-between items-center"
                    >
                      <span className="text-sm">{skill}</span>
                      <Badge variant="secondary">{85 - index * 10}</Badge>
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
