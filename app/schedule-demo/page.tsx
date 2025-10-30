/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { CheckCircle2, AlertCircle, Calendar } from "lucide-react";
import { z } from "zod";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { addDoc, serverTimestamp } from "firebase/firestore";
import toast, { Toaster } from "react-hot-toast";
import { demoCollection } from "@/utils/firebaseConfig";

const demoSchema = z.object({
  name: z
    .string()
    .min(2, "Please enter your full name (at least 2 characters)")
    .max(50, "Name is too long (maximum 50 characters)"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address (e.g., name@example.com)"),
  company: z
    .string()
    .min(2, "Please enter your company name (at least 2 characters)")
    .max(100, "Company name is too long (maximum 100 characters)"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number (at least 10 digits)")
    .regex(
      /^[\d\s+()-]+$/,
      "Phone number can only contain numbers, spaces, +, -, and ()"
    ),
  product: z.string().min(1, "Please select a product"),
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a time"),
});

type DemoFormData = z.infer<typeof demoSchema>;

export default function ScheduleDemoPage() {
  const [formData, setFormData] = useState<DemoFormData>({
    name: "",
    email: "",
    company: "",
    phone: "",
    product: "",
    date: "",
    time: "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof DemoFormData, string>>
  >({});
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const products = [
    "Enterprise Search",
    "Skill Hunter",
    "Next Gen Retail",
    "Language Therapist",
    "Cloud Migration",
    "Enterprise Mobile App",
    "Data Analytics & AI",
    "Internet of Things",
  ];

  const timeSlots = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name as keyof DemoFormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    try {
      // Validate form data
      const validatedData = demoSchema.parse(formData);

      // Save to Firebase Firestore
      await addDoc(demoCollection, {
        ...validatedData,
        createdAt: serverTimestamp(),
        status: "pending", // Status for tracking: pending, confirmed, completed, cancelled
      });

      // Show success toast
      toast.success(
        "Demo scheduled successfully! Check your email for confirmation.",
        {
          duration: 5000,
          position: "top-center",
          icon: "🎉",
          style: {
            background: "#10b981",
            color: "#fff",
            fontWeight: "600",
          },
        }
      );

      // Reset form and show success state
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        product: "",
        date: "",
        time: "",
      });

      // Hide success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      if (error instanceof z.ZodError) {
        // Validation errors
        const newErrors: Partial<Record<keyof DemoFormData, string>> = {};
        error.issues.forEach((issue) => {
          if (issue.path[0]) {
            newErrors[issue.path[0] as keyof DemoFormData] = issue.message;
          }
        });
        setErrors(newErrors);

        toast.error("Please fix the errors in the form", {
          duration: 4000,
          position: "top-center",
          icon: "❌",
        });
      } else {
        // Firebase or network errors
        console.error("Error scheduling demo:", error);
        toast.error("Failed to schedule demo. Please try again later.", {
          duration: 5000,
          position: "top-center",
          icon: "❌",
          style: {
            background: "#ef4444",
            color: "#fff",
            fontWeight: "600",
          },
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 30);
  const maxDateStr = maxDate.toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-cyan-50/30">
      {/* Toast Container */}
      <Toaster />

      <Header />
      {/* Hero Section */}
      <section className="relative overflow-hidden py-12 md:py-16">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, rgb(59, 130, 246) 1px, transparent 0)`,
              backgroundSize: "48px 48px",
            }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              <Calendar className="w-4 h-4 mr-2" />
              Schedule Your Demo
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-cyan-900 bg-clip-text text-transparent leading-tight">
              See Our Solutions in Action
            </h1>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              Book a personalized demo with our experts and discover how our
              solutions can transform your business. Get insights tailored to
              your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Demo Form Section */}
      <section className="pb-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="border-2 border-gray-200 bg-white shadow-xl">
            <CardHeader className="space-y-2 pb-6">
              <CardTitle className="text-3xl font-bold text-gray-900">
                Book Your Demo
              </CardTitle>
              <CardDescription className="text-base">
                Fill out the form below and we&apos;ll schedule a time that
                works best for you
              </CardDescription>
            </CardHeader>
            <CardContent>
              {submitted && (
                <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl flex items-start gap-3 animate-in fade-in slide-in-from-top-4 duration-500">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-green-900 text-lg">
                      Demo scheduled successfully!
                    </p>
                    <p className="text-sm text-green-700 mt-1">
                      Check your email for confirmation details. Our team will
                      reach out shortly.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information Section */}
                <div className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label
                        htmlFor="name"
                        className="text-sm font-semibold text-gray-700"
                      >
                        Name *
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className={`h-11 ${
                          errors.name
                            ? "border-red-500 focus-visible:ring-red-500"
                            : "border-gray-300 focus-visible:ring-blue-500"
                        }`}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="text-sm font-semibold text-gray-700"
                      >
                        Email *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className={`h-11 ${
                          errors.email
                            ? "border-red-500 focus-visible:ring-red-500"
                            : "border-gray-300 focus-visible:ring-blue-500"
                        }`}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label
                        htmlFor="company"
                        className="text-sm font-semibold text-gray-700"
                      >
                        Company *
                      </Label>
                      <Input
                        id="company"
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Acme Inc."
                        className={`h-11 ${
                          errors.company
                            ? "border-red-500 focus-visible:ring-red-500"
                            : "border-gray-300 focus-visible:ring-blue-500"
                        }`}
                      />
                      {errors.company && (
                        <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.company}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="phone"
                        className="text-sm font-semibold text-gray-700"
                      >
                        Phone *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91-9876543210"
                        className={`h-11 ${
                          errors.phone
                            ? "border-red-500 focus-visible:ring-red-500"
                            : "border-gray-300 focus-visible:ring-blue-500"
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Demo Details Section */}
                <div className="space-y-6 border-t border-gray-200 pt-6">
                  <div className="space-y-2">
                    <Label
                      htmlFor="product"
                      className="text-sm font-semibold text-gray-700"
                    >
                      Select Product *
                    </Label>
                    <select
                      id="product"
                      name="product"
                      value={formData.product}
                      onChange={handleChange}
                      className={`w-full h-11 px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 ${
                        errors.product
                          ? "border-red-500 focus-visible:ring-red-500"
                          : "border-gray-300 focus:ring-blue-500"
                      }`}
                    >
                      <option value="">Choose a product...</option>
                      {products.map((product) => (
                        <option key={product} value={product}>
                          {product}
                        </option>
                      ))}
                    </select>
                    {errors.product && (
                      <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.product}
                      </p>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label
                        htmlFor="date"
                        className="text-sm font-semibold text-gray-700"
                      >
                        Preferred Date *
                      </Label>
                      <Input
                        id="date"
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        min={minDate}
                        max={maxDateStr}
                        className={`h-11 ${
                          errors.date
                            ? "border-red-500 focus-visible:ring-red-500"
                            : "border-gray-300 focus-visible:ring-blue-500"
                        }`}
                      />
                      {errors.date && (
                        <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="time"
                        className="text-sm font-semibold text-gray-700"
                      >
                        Preferred Time (IST) *
                      </Label>
                      <select
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        className={`w-full h-11 px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 ${
                          errors.time
                            ? "border-red-500 focus:ring-red-500"
                            : "border-gray-300 focus:ring-blue-500"
                        }`}
                      >
                        <option value="">Choose a time...</option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.time && (
                        <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.time}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-12 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Scheduling...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      Schedule Demo
                    </span>
                  )}
                </Button>
              </form>

              {/* Info Box */}
              <Card className="border-2 border-gray-200 bg-blue-50 mt-6">
                <CardContent className="pt-6">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold text-blue-700">
                      What to expect:
                    </span>{" "}
                    Our expert will walk you through the platform, answer your
                    questions, and discuss how our solutions can address your
                    specific needs. Demo typically takes 30-45 minutes.
                  </p>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </div>
      </section>
      <Footer />
    </div>
  );
}
