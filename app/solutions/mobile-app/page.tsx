"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  Smartphone,
  Zap,
  Shield,
  Users,
  CheckCircle2,
  Sparkles,
  Cloud,
  BarChart3,
} from "lucide-react";

export default function MobileAppPage() {
  const features = [
    {
      icon: Smartphone,
      title: "Cross-Platform Development",
      description:
        "Build once, deploy everywhere with native performance on iOS and Android",
    },
    {
      icon: Zap,
      title: "Lightning Fast Performance",
      description:
        "Optimized for speed with minimal latency and instant load times",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description:
        "Bank-grade encryption and compliance with industry standards",
    },
    {
      icon: Cloud,
      title: "Cloud Integration",
      description: "Seamless integration with GCP and Azure cloud services",
    },
    {
      icon: Users,
      title: "User-Centric Design",
      description: "Intuitive interfaces designed for maximum user engagement",
    },
    {
      icon: BarChart3,
      title: "Analytics & Insights",
      description:
        "Real-time analytics to track user behavior and app performance",
    },
  ];

  const capabilities = [
    {
      number: "01",
      title: "Native Performance",
      items: [
        "Swift/Kotlin development",
        "Optimized memory management",
        "60 FPS animations",
      ],
    },
    {
      number: "02",
      title: "Cloud Connectivity",
      items: [
        "Real-time data sync",
        "Offline-first architecture",
        "Push notifications",
      ],
    },
    {
      number: "03",
      title: "Security & Compliance",
      items: [
        "End-to-end encryption",
        "Biometric authentication",
        "GDPR compliant",
      ],
    },
    {
      number: "04",
      title: "Scalability",
      items: [
        "Auto-scaling backend",
        "Multi-region deployment",
        "Load balancing",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white py-16 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50/40 via-white to-pink-50/30"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-100/20 to-pink-100/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-2 border-purple-500/30 text-purple-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4" />
              Enterprise Mobile Solutions
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight text-gray-900">
              Enterprise{" "}
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                Mobile Apps
              </span>{" "}
              That Scale
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
              Build powerful, secure mobile applications with enterprise-grade
              infrastructure and cloud integration.
            </p>

            <Link href="/contact">
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-600/90 hover:to-pink-600/90 text-white px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all">
                Start Your Project
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-gradient-to-br from-purple-50/50 to-pink-50/30 border-y-2 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Core Features
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need for enterprise mobile success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={idx}
                  className="border-2 border-gray-300 hover:border-purple-500 transition-all duration-300 bg-white hover:shadow-lg hover:shadow-purple-100/50"
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl flex items-center justify-center mb-4 border-2 border-purple-500/20">
                      <Icon className="w-6 h-6 text-purple-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Technical Capabilities
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((cap, idx) => (
              <Card
                key={idx}
                className="border-2 border-gray-300 hover:border-purple-500 transition-all duration-300 bg-white hover:shadow-lg hover:shadow-purple-100/50"
              >
                <CardContent className="p-6">
                  <div className="text-4xl font-bold text-purple-600/20 mb-3">
                    {cap.number}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">
                    {cap.title}
                  </h3>
                  <ul className="space-y-2">
                    {cap.items.map((item, iIdx) => (
                      <li
                        key={iIdx}
                        className="flex items-start gap-2 text-sm text-gray-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Ready to Build Your Enterprise App?
          </h2>
          <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto">
            Let our experts guide you through the development process
          </p>

          <Link href="/contact">
            <Button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all">
              Schedule Consultation
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
