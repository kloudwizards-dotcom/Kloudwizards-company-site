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
      const validatedData = contactSchema.parse(formData);

      await addDoc(contactCollection, {
        ...validatedData,
        createdAt: serverTimestamp(),
        status: "new",
      });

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

      setSubmitted(true);
      setFormData({ name: "", email: "", company: "", phone: "", message: "" });

      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      if (error instanceof z.ZodError) {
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
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a]">
      <Toaster />
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-24 bg-gradient-to-br from-blue-50/50 via-white to-cyan-50/30 dark:from-blue-950/10 dark:via-[#0a0a0a] dark:to-cyan-950/5 border-b border-gray-200 dark:border-gray-800">
        <style>{`
          @keyframes fadeInDown {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .hero-badge { animation: fadeInDown 0.6s ease-out; }
          .hero-title { animation: fadeInUp 0.6s ease-out 0.1s both; }
          .hero-desc { animation: fadeInUp 0.6s ease-out 0.2s both; }
        `}</style>

        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, rgb(59, 130, 246) 1px, transparent 0)`,
              backgroundSize: "48px 48px",
            }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="hero-badge inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100/80 to-cyan-100/80 dark:from-blue-500/20 dark:to-cyan-500/20 text-blue-700 dark:text-blue-400 rounded-full text-sm font-medium border border-blue-200 dark:border-blue-500/30 backdrop-blur-sm hover:shadow-lg transition-all">
              <Mail className="w-4 h-4 mr-2" />
              Let&apos;s Connect
            </div>

            <h1 className="hero-title text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white leading-tight">
              Get in Touch with Our{" "}
              <span className="bg-gradient-to-r from-blue-600 dark:from-blue-400 to-cyan-600 dark:to-cyan-400 bg-clip-text text-transparent">
                Team
              </span>
            </h1>

            <p className="hero-desc text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Have questions about our solutions? We&apos;re here to help. Reach
              out to us and let&apos;s discuss how we can transform your
              business.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-24 bg-white dark:bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-10">
            {/* Contact Info Cards - Left Column */}
            <div className="lg:col-span-1">
              <div className="space-y-6">
                {contactInfo.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Card
                      key={index}
                      className="group border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 bg-white dark:bg-gray-900/30 hover:shadow-lg transition-all duration-300 overflow-hidden"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div
                            className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}
                          >
                            <Icon className="w-7 h-7 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                              {item.title}
                            </h3>
                            <p className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-1 break-words">
                              {item.content}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Contact Form - Right Column */}
            <div className="lg:col-span-2">
              <Card className="border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900/30 shadow-xl hover:shadow-2xl transition-all duration-300">
                <CardHeader className="space-y-3 pb-6 border-b border-gray-200 dark:border-gray-700">
                  <CardTitle className="text-4xl font-bold text-gray-900 dark:text-white">
                    Send us a Message
                  </CardTitle>
                  <CardDescription className="text-lg text-gray-600 dark:text-gray-400">
                    Fill out the form below and we&apos;ll get back to you
                    shortly
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-8">
                  {submitted && (
                    <div className="mb-8 p-5 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border-2 border-green-200 dark:border-green-700/50 rounded-xl flex items-start gap-4 animate-in fade-in slide-in-from-top-4 duration-500">
                      <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-green-900 dark:text-green-100 text-lg">
                          Message sent successfully!
                        </p>
                        <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                          We&apos;ll be in touch soon.
                        </p>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name and Email */}
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label
                          htmlFor="name"
                          className="text-sm font-semibold text-gray-700 dark:text-gray-300"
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
                          className={`h-11 px-4 bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 rounded-lg font-medium ${errors.name
                              ? "border-red-500 focus-visible:ring-red-500"
                              : "border-gray-300 dark:border-gray-600 focus-visible:ring-blue-500"
                            } focus-visible:ring-2 focus-visible:ring-offset-0 transition-all duration-300`}
                        />
                        {errors.name && (
                          <p className="text-xs text-red-600 dark:text-red-400 mt-2 flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="email"
                          className="text-sm font-semibold text-gray-700 dark:text-gray-300"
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
                          className={`h-11 px-4 bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 rounded-lg font-medium ${errors.email
                              ? "border-red-500 focus-visible:ring-red-500"
                              : "border-gray-300 dark:border-gray-600 focus-visible:ring-blue-500"
                            } focus-visible:ring-2 focus-visible:ring-offset-0 transition-all duration-300`}
                        />
                        {errors.email && (
                          <p className="text-xs text-red-600 dark:text-red-400 mt-2 flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Company and Phone */}
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label
                          htmlFor="company"
                          className="text-sm font-semibold text-gray-700 dark:text-gray-300"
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
                          className={`h-11 px-4 bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 rounded-lg font-medium ${errors.company
                              ? "border-red-500 focus-visible:ring-red-500"
                              : "border-gray-300 dark:border-gray-600 focus-visible:ring-blue-500"
                            } focus-visible:ring-2 focus-visible:ring-offset-0 transition-all duration-300`}
                        />
                        {errors.company && (
                          <p className="text-xs text-red-600 dark:text-red-400 mt-2 flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.company}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="phone"
                          className="text-sm font-semibold text-gray-700 dark:text-gray-300"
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
                          className={`h-11 px-4 bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 rounded-lg font-medium ${errors.phone
                              ? "border-red-500 focus-visible:ring-red-500"
                              : "border-gray-300 dark:border-gray-600 focus-visible:ring-blue-500"
                            } focus-visible:ring-2 focus-visible:ring-offset-0 transition-all duration-300`}
                        />
                        {errors.phone && (
                          <p className="text-xs text-red-600 dark:text-red-400 mt-2 flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="message"
                        className="text-sm font-semibold text-gray-700 dark:text-gray-300"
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
                        className={`resize-none px-4 py-3 bg-white dark:bg-gray-800 border-2 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 rounded-lg font-medium ${errors.message
                            ? "border-red-500 focus-visible:ring-red-500"
                            : "border-gray-300 dark:border-gray-600 focus-visible:ring-blue-500"
                          } focus-visible:ring-2 focus-visible:ring-offset-0 transition-all duration-300`}
                      />
                      {errors.message && (
                        <p className="text-xs text-red-600 dark:text-red-400 mt-2 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full h-13 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 dark:from-blue-500 dark:to-cyan-500 dark:hover:from-blue-600 dark:hover:to-cyan-600 text-white font-bold text-base shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg hover:scale-[1.02] active:scale-95"
                    >
                      {isLoading ? (
                        <span className="flex items-center justify-center gap-2">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Sending...
                        </span>
                      ) : (
                        <span className="flex items-center justify-center gap-2">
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
