/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Send,
} from "lucide-react";
import { z } from "zod";
import { addDoc, serverTimestamp } from "firebase/firestore";
import toast, { Toaster } from "react-hot-toast";
import { contactCollection } from "@/utils/firebaseConfig";

const contactSchema = z.object({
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
  message: z
    .string()
    .min(10, "Please provide more details (at least 10 characters)")
    .max(1000, "Message is too long (maximum 1000 characters)"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormData, string>>
  >({});
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name as keyof ContactFormData]) {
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
      const validatedData = contactSchema.parse(formData);

      // Save to Firebase Firestore
      await addDoc(contactCollection, {
        ...validatedData,
        createdAt: serverTimestamp(),
        status: "new", // Optional: for tracking message status
      });

      // Show success toast
      toast.success("Message sent successfully! We'll get back to you soon.", {
        duration: 5000,
        position: "top-center",
        icon: "✅",
        style: {
          background: "#10b981",
          color: "#fff",
          fontWeight: "600",
        },
      });

      // Reset form and show success state
      setSubmitted(true);
      setFormData({ name: "", email: "", company: "", phone: "", message: "" });

      // Hide success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      if (error instanceof z.ZodError) {
        // Validation errors
        const newErrors: Partial<Record<keyof ContactFormData, string>> = {};
        error.issues.forEach((issue) => {
          if (issue.path[0]) {
            newErrors[issue.path[0] as keyof ContactFormData] = issue.message;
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
        console.error("Error submitting form:", error);
        toast.error("Failed to send message. Please try again later.", {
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

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      content: "+91-9448306455",
      description: "Mon-Fri, 9 AM - 6 PM IST",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Mail,
      title: "Email",
      content: "team@kloudwizards.com",
      description: "We'll respond within 24 hours",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: MapPin,
      title: "Location",
      content: "India",
      description: "Serving clients globally",
      color: "from-orange-500 to-red-500",
    },
  ];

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
              <Mail className="w-4 h-4 mr-2" />
              Let&apos;s Connect
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-cyan-900 bg-clip-text text-transparent leading-tight">
              Get in Touch with Our Team
            </h1>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              Have questions about our solutions? We&apos;re here to help. Reach
              out to us and let&apos;s discuss how we can transform your
              business.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Contact Info Cards */}
            <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none lg:h-full">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Card
                    key={index}
                    className="py-0 bg group border-2 border-gray-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 bg-white overflow-hidden  w-[280px] lg:w-full snap-center lg:flex-1"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}
                        >
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-bold text-gray-900 mb-2">
                            {item.title}
                          </h3>
                          <p className="text-base font-semibold text-gray-900 mb-1">
                            {item.content}
                          </p>
                          <p className="text-sm text-gray-500">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-2 border-gray-200 bg-white shadow-xl">
                <CardHeader className="space-y-2 pb-6">
                  <CardTitle className="text-3xl font-bold text-gray-900">
                    Send us a Message
                  </CardTitle>
                  <CardDescription className="text-base">
                    Fill out the form below and we&apos;ll get back to you
                    shortly
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {submitted && (
                    <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl flex items-start gap-3 animate-in fade-in slide-in-from-top-4 duration-500">
                      <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-green-900 text-lg">
                          Message sent successfully!
                        </p>
                        <p className="text-sm text-green-700 mt-1">
                          We&apos;ll be in touch soon.
                        </p>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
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

                    <div className="space-y-2">
                      <Label
                        htmlFor="message"
                        className="text-sm font-semibold text-gray-700"
                      >
                        Message *
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project or inquiry..."
                        rows={6}
                        className={`resize-none ${
                          errors.message
                            ? "border-red-500 focus-visible:ring-red-500"
                            : "border-gray-300 focus-visible:ring-blue-500"
                        }`}
                      />
                      {errors.message && (
                        <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full h-12 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <span className="flex items-center gap-2">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Sending...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Send className="w-5 h-5" />
                          Send Message
                        </span>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
