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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Trash2, Eye, Save, Settings, Copy } from "lucide-react";

interface FormField {
  id: string;
  type: "text" | "textarea" | "select" | "checkbox" | "radio" | "file";
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[];
}

export default function FormBuilder() {
  const [formTitle, setFormTitle] = useState("New Achievement Form");
  const [formDescription, setFormDescription] = useState(
    "Submit your achievement details for verification"
  );
  const [fields, setFields] = useState<FormField[]>([
    {
      id: "1",
      type: "text",
      label: "Achievement Title",
      placeholder: "Enter achievement title",
      required: true,
    },
    {
      id: "2",
      type: "textarea",
      label: "Description",
      placeholder: "Describe your achievement",
      required: true,
    },
    {
      id: "3",
      type: "select",
      label: "Category",
      required: true,
      options: [
        "Technical Competition",
        "Sports",
        "Cultural",
        "Research",
        "Internship",
      ],
    },
  ]);

  const [selectedFieldType, setSelectedFieldType] =
    useState<FormField["type"]>("text");

  const addField = () => {
    const newField: FormField = {
      id: Date.now().toString(),
      type: selectedFieldType,
      label: `New ${selectedFieldType} field`,
      required: false,
      ...(selectedFieldType === "select" || selectedFieldType === "radio"
        ? { options: ["Option 1", "Option 2"] }
        : {}),
    };
    setFields([...fields, newField]);
  };

  const removeField = (id: string) => {
    setFields(fields.filter((field) => field.id !== id));
  };

  const updateField = (id: string, updates: Partial<FormField>) => {
    setFields(
      fields.map((field) =>
        field.id === id ? { ...field, ...updates } : field
      )
    );
  };

  const existingForms = [
    {
      id: 1,
      title: "Technical Achievement Form",
      description: "For technical competitions and certifications",
      fields: 8,
      submissions: 45,
      status: "Active",
      lastModified: "2024-01-15",
    },
    {
      id: 2,
      title: "Sports Achievement Form",
      description: "For sports competitions and tournaments",
      fields: 6,
      submissions: 23,
      status: "Active",
      lastModified: "2024-01-10",
    },
    {
      id: 3,
      title: "Research Publication Form",
      description: "For research papers and publications",
      fields: 12,
      submissions: 8,
      status: "Draft",
      lastModified: "2024-01-08",
    },
  ];

  const renderFieldPreview = (field: FormField) => {
    switch (field.type) {
      case "text":
        return (
          <Input
            placeholder={field.placeholder}
            disabled
            className="opacity-60"
          />
        );
      case "textarea":
        return (
          <Textarea
            placeholder={field.placeholder}
            disabled
            className="opacity-60"
          />
        );
      case "select":
        return (
          <Select disabled>
            <SelectTrigger className="opacity-60">
              <SelectValue placeholder="Select an option" />
            </SelectTrigger>
          </Select>
        );
      case "checkbox":
        return (
          <div className="flex items-center space-x-2 opacity-60">
            <input type="checkbox" disabled />
            <span className="text-sm">Checkbox option</span>
          </div>
        );
      case "radio":
        return (
          <div className="space-y-2 opacity-60">
            {field.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <input type="radio" disabled />
                <span className="text-sm">{option}</span>
              </div>
            ))}
          </div>
        );
      case "file":
        return <Input type="file" disabled className="opacity-60" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Form Builder</h2>
          <p className="text-muted-foreground">
            Create and manage achievement submission forms
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Eye className="mr-2 h-4 w-4" />
            Preview
          </Button>
          <Button>
            <Save className="mr-2 h-4 w-4" />
            Save Form
          </Button>
        </div>
      </div>

      <Tabs defaultValue="builder" className="space-y-6">
        <TabsList>
          <TabsTrigger value="builder">Form Builder</TabsTrigger>
          <TabsTrigger value="existing">Existing Forms</TabsTrigger>
          <TabsTrigger value="submissions">Submissions</TabsTrigger>
        </TabsList>

        <TabsContent value="builder">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Form Builder */}
            <div className="lg:col-span-2 space-y-6">
              {/* Form Settings */}
              <Card>
                <CardHeader>
                  <CardTitle>Form Settings</CardTitle>
                  <CardDescription>
                    Configure basic form information
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="form-title">Form Title</Label>
                    <Input
                      id="form-title"
                      value={formTitle}
                      onChange={(e) => setFormTitle(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="form-description">Description</Label>
                    <Textarea
                      id="form-description"
                      value={formDescription}
                      onChange={(e) => setFormDescription(e.target.value)}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Form Fields */}
              <Card>
                <CardHeader>
                  <CardTitle>Form Fields</CardTitle>
                  <CardDescription>
                    Add and configure form fields
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {fields.map((field, index) => (
                    <div
                      key={field.id}
                      className="border rounded-lg p-4 space-y-3"
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{field.type}</Badge>
                          <span className="font-medium">{field.label}</span>
                          {field.required && (
                            <Badge variant="secondary" className="text-xs">
                              Required
                            </Badge>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeField(field.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Field Label</Label>
                          <Input
                            value={field.label}
                            onChange={(e) =>
                              updateField(field.id, { label: e.target.value })
                            }
                          />
                        </div>
                        {(field.type === "text" ||
                          field.type === "textarea") && (
                          <div className="space-y-2">
                            <Label>Placeholder</Label>
                            <Input
                              value={field.placeholder || ""}
                              onChange={(e) =>
                                updateField(field.id, {
                                  placeholder: e.target.value,
                                })
                              }
                            />
                          </div>
                        )}
                      </div>

                      {(field.type === "select" || field.type === "radio") && (
                        <div className="space-y-2">
                          <Label>Options (one per line)</Label>
                          <Textarea
                            value={field.options?.join("\n") || ""}
                            onChange={(e) =>
                              updateField(field.id, {
                                options: e.target.value
                                  .split("\n")
                                  .filter(Boolean),
                              })
                            }
                            placeholder="Option 1&#10;Option 2&#10;Option 3"
                          />
                        </div>
                      )}

                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={field.required}
                          onChange={(e) =>
                            updateField(field.id, {
                              required: e.target.checked,
                            })
                          }
                        />
                        <Label className="text-sm">Required field</Label>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Add Field */}
              <Card>
                <CardHeader>
                  <CardTitle>Add Field</CardTitle>
                  <CardDescription>Select field type to add</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Select
                    value={selectedFieldType}
                    onValueChange={(value: FormField["type"]) =>
                      setSelectedFieldType(value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="text">Text Input</SelectItem>
                      <SelectItem value="textarea">Text Area</SelectItem>
                      <SelectItem value="select">Dropdown</SelectItem>
                      <SelectItem value="checkbox">Checkbox</SelectItem>
                      <SelectItem value="radio">Radio Buttons</SelectItem>
                      <SelectItem value="file">File Upload</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button onClick={addField} className="w-full">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Field
                  </Button>
                </CardContent>
              </Card>

              {/* Form Preview */}
              <Card>
                <CardHeader>
                  <CardTitle>Preview</CardTitle>
                  <CardDescription>How your form will look</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-semibold">{formTitle}</h3>
                    <p className="text-sm text-muted-foreground">
                      {formDescription}
                    </p>
                  </div>

                  {fields.map((field) => (
                    <div key={field.id} className="space-y-2">
                      <Label className="text-sm">
                        {field.label}
                        {field.required && (
                          <span className="text-red-500 ml-1">*</span>
                        )}
                      </Label>
                      {renderFieldPreview(field)}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="existing">
          <div className="space-y-4">
            {existingForms.map((form) => (
              <Card key={form.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{form.title}</CardTitle>
                      <CardDescription>{form.description}</CardDescription>
                    </div>
                    <Badge
                      variant={
                        form.status === "Active" ? "default" : "secondary"
                      }
                    >
                      {form.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                    <div>
                      <span className="font-medium text-muted-foreground">
                        Fields:
                      </span>
                      <p className="mt-1">{form.fields}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">
                        Submissions:
                      </span>
                      <p className="mt-1">{form.submissions}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">
                        Status:
                      </span>
                      <p className="mt-1">{form.status}</p>
                    </div>
                    <div>
                      <span className="font-medium text-muted-foreground">
                        Last Modified:
                      </span>
                      <p className="mt-1">
                        {new Date(form.lastModified).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="mr-2 h-4 w-4" />
                      Preview
                    </Button>
                    <Button variant="outline" size="sm">
                      <Copy className="mr-2 h-4 w-4" />
                      Duplicate
                    </Button>
                    <Button variant="outline" size="sm">
                      <Settings className="mr-2 h-4 w-4" />
                      Edit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="submissions">
          <Card>
            <CardHeader>
              <CardTitle>Form Submissions</CardTitle>
              <CardDescription>
                View and manage form submissions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <Settings className="mx-auto h-12 w-12 mb-4" />
                <p>Submission management coming soon</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
