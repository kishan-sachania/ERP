import React, { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  X,
  Plus,
  User,
  Building,
  Mail,
  Phone,
  MessageCircle,
  Notebook,
} from "lucide-react";
import { toast } from "sonner";

interface CustomField {
  id: string;
  name: string;
  type: "text" | "email" | "phone" | "number" | "textarea";
  value: string;
}

interface CreateLeadFormProps {
  onLeadCreated?: (lead: any) => void;
}

export function CreateLeadForm({
  onLeadCreated,
}: CreateLeadFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    leadName: "",
    salutation: "",
    firstName: "",
    lastName: "",
    companyName: "",
    email: "",
    phone: "",
    whatsapp: "",
    notes: "",
  });

  const [customFields, setCustomFields] = useState<CustomField[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const addCustomField = () => {
    const newField: CustomField = {
      id: Date.now().toString(),
      name: "",
      type: "text",
      value: "",
    };
    setCustomFields((prev) => [...prev, newField]);
  };

  const removeCustomField = (id: string) => {
    setCustomFields((prev) => prev.filter((field) => field.id !== id));
  };

  const updateCustomField = (
    id: string,
    field: keyof CustomField,
    value: string
  ) => {
    setCustomFields((prev) =>
      prev.map((f) => (f.id === id ? { ...f, [field]: value } : f))
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const newLead = {
        id: Date.now().toString(),
        ...formData,
        customFields: customFields.filter((field) => field.name.trim() !== ""),
        status: "new",
        createdAt: new Date().toISOString(),
      };

      // Call the callback if provided
      if (onLeadCreated) {
        onLeadCreated(newLead);
      }

      // Show success message
      toast.success("Lead created successfully!");

      // Reset form
      setFormData({
        leadName: "",
        salutation: "",
        firstName: "",
        lastName: "",
        companyName: "",
        email: "",
        phone: "",
        whatsapp: "",
        notes: "",
      });
      setCustomFields([]);

              // Close the sheet
        setIsOpen(false);
    } catch (error) {
      toast.error("Failed to create lead. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      leadName: "",
      salutation: "",
      firstName: "",
      lastName: "",
      companyName: "",
      email: "",
      phone: "",
      whatsapp: "",
      notes: "",
    });
    setCustomFields([]);
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          className="bg-custom-primary hover:bg-custom-primary/90 text-white"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Lead
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[50vw] sm:w-[50vw] sm:max-w-none overflow-y-auto bg-white focus:outline-none [&>*]:focus:outline-none [&_button]:focus:outline-none">
        <SheetHeader className="pb-6">
          <SheetTitle className="text-2xl font-bold text-gray-900 flex items-center">
            <User className="h-6 w-6 mr-2 text-black" />
            Create New Lead
          </SheetTitle>
          <SheetDescription>
            Add a new lead to your CRM system. Fill in the details below.
          </SheetDescription>
        </SheetHeader>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 mb-2 space-x-2 overflow-x-hidden focus:outline-none"
        >
          {/* General Information */}
          <Card className="text-black bg-white border-gray-200 shadow-sm w-full mx-2">
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <User className="h-5 w-5 mr-2 text-blue-500" />
                General Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="leadName">Lead Name *</Label>
                  <Input
                    id="leadName"
                    placeholder="Person or Company name"
                    value={formData.leadName}
                    onChange={(e) =>
                      handleInputChange("leadName", e.target.value)
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="salutation">Salutation</Label>
                  <Select
                    value={formData.salutation}
                    onValueChange={(value) =>
                      handleInputChange("salutation", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select salutation" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mr">Mr.</SelectItem>
                      <SelectItem value="ms">Ms.</SelectItem>
                      <SelectItem value="mrs">Mrs.</SelectItem>
                      <SelectItem value="dr">Dr.</SelectItem>
                      <SelectItem value="prof">Prof.</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    placeholder="Enter first name"
                    value={formData.firstName}
                    onChange={(e) =>
                      handleInputChange("firstName", e.target.value)
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    placeholder="Enter last name"
                    value={formData.lastName}
                    onChange={(e) =>
                      handleInputChange("lastName", e.target.value)
                    }
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="companyName" className="flex items-center">
                  <Building className="h-4 w-4 mr-1" />
                  Company Name (if B2B)
                </Label>
                <Input
                  id="companyName"
                  placeholder="Enter company name"
                  value={formData.companyName}
                  onChange={(e) =>
                    handleInputChange("companyName", e.target.value)
                  }
                />
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="text-black bg-white border-gray-200 shadow-sm w-full">
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Mail className="h-5 w-5 mr-2 text-green-500" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center">
                  <Mail className="h-4 w-4 mr-1" />
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center">
                    <Phone className="h-4 w-4 mr-1" />
                    Phone / Mobile Number *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="whatsapp" className="flex items-center">
                    <MessageCircle className="h-4 w-4 mr-1" />
                    WhatsApp (optional)
                  </Label>
                  <Input
                    id="whatsapp"
                    type="tel"
                    placeholder="Enter WhatsApp number"
                    value={formData.whatsapp}
                    onChange={(e) =>
                      handleInputChange("whatsapp", e.target.value)
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Custom Fields */}
          <Card className="text-black bg-white border-gray-200 shadow-sm w-full">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Custom Fields</CardTitle>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addCustomField}
                  className="flex items-center bg-white  border border-green-200 "
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add Field
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {customFields.length === 0 ? (
                <p className="text-gray-500 text-sm">
                  No custom fields added yet.
                </p>
              ) : (
                customFields.map((field) => (
                  <div
                    key={field.id}
                    className="flex items-center space-x-2 p-3 border rounded-lg"
                  >
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-2">
                      <Input
                        placeholder="Field name"
                        value={field.name}
                        onChange={(e) =>
                          updateCustomField(field.id, "name", e.target.value)
                        }
                      />
                      <Select
                        value={field.type}
                        onValueChange={(value: any) =>
                          updateCustomField(field.id, "type", value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="text">Text</SelectItem>
                          <SelectItem value="email">Email</SelectItem>
                          <SelectItem value="phone">Phone</SelectItem>
                          <SelectItem value="number">Number</SelectItem>
                          <SelectItem value="textarea">Textarea</SelectItem>
                        </SelectContent>
                      </Select>
                      {field.type === "textarea" ? (
                        <Textarea
                          placeholder="Field value"
                          value={field.value}
                          onChange={(e) =>
                            updateCustomField(field.id, "value", e.target.value)
                          }
                          rows={2}
                        />
                      ) : (
                        <Input
                          type={field.type === "number" ? "number" : field.type}
                          placeholder="Field value"
                          value={field.value}
                          onChange={(e) =>
                            updateCustomField(field.id, "value", e.target.value)
                          }
                        />
                      )}
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeCustomField(field.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Notes */}
          <Card className="text-black bg-white border-gray-200 shadow-sm w-full">
            <CardHeader>
              <CardTitle className="text-lg">Additional Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Add any additional notes about this lead..."
                value={formData.notes}
                onChange={(e) => handleInputChange("notes", e.target.value)}
                rows={4}
              />
            </CardContent>
          </Card>

          {/* Form Actions */}
          <div className="flex justify-end space-x-3 pt-6 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={resetForm}
              disabled={isSubmitting}
              className="bg-white  border-green-200"
            >
              Reset
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
              disabled={isSubmitting}
              className="bg-white  border-green-200"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-custom-primary hover:bg-custom-primary/90"
            >
              {isSubmitting ? "Creating..." : "Create Lead"}
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}
