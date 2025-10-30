"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  Zap,
  TrendingUp,
  Sparkles,
  BarChart3,
  Cpu,
} from "lucide-react";

export default function DataLakePage() {
  const benefits = [
    {
      icon: Zap,
      title: "Faster Analytics",
      stat: "10X",
      description:
        "Process data faster using cutting-edge cloud data lake services",
    },
    {
      icon: TrendingUp,
      title: "Increased Efficiency",
      stat: "54%",
      description: "Cost reduction compared to on-premise Hadoop deployment",
    },
    {
      icon: Cpu,
      title: "Autoscale Compute",
      stat: "Auto",
      description:
        "Save time and effort by leveraging autoscaling cloud solutions",
    },
    {
      icon: BarChart3,
      title: "Highly Scalable",
      stat: "∞",
      description: "Handle unlimited data volume with elastic infrastructure",
    },
  ];

  const challenges = [
    {
      title: "Handling High Data Volume and Velocity",
      description:
        "Efficient ingestion and storage of high-frequency, granular data streams from IoT devices in a reliable and cost-effective manner.",
    },
    {
      title: "Interfacing with Proprietary OT Protocols",
      description:
        "Seamless transformation of diverse industrial protocols into standard formats such as MQTT and OPC UA for unified data integration.",
    },
    {
      title: "Advanced Data Processing Requirements",
      description:
        "High-performance, low-latency processing of time-series data, supporting real-time aggregation, analytics, and pattern recognition.",
    },
    {
      title: "ML-Ready Data Preparation",
      description:
        "Scalable and flexible compute infrastructure to support advanced AI/ML workloads with curated, high-quality data provisioning.",
    },
  ];

  const phases = [
    {
      title: "Assessment",
      description:
        "Introduce cloud data architecture and conduct comprehensive analysis of existing data lake",
    },
    {
      title: "Design & Planning",
      description:
        "Design cloud data lake architecture based on assessment with detailed implementation plan",
    },
    {
      title: "Migration/Modernization",
      description:
        "Migrate storage and data processing to cloud-native technologies iteratively",
    },
    {
      title: "Optimization",
      description:
        "Continuous performance tuning and cost optimization for your data lake",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white py-16 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/40 via-white to-teal-50/30"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-100/20 to-teal-100/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border-2 border-emerald-500/30 text-emerald-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4" />
              Data Lake Modernization
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight text-gray-900">
              Modernize Your{" "}
              <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 bg-clip-text text-transparent">
                Data Lake
              </span>{" "}
              on Cloud
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
              Migrate and modernize your data lake to be scalable, robust,
              secure, and fast with our professional services.
            </p>

            <Link href="/contact">
              <Button className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-600/90 hover:to-teal-600/90 text-white px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all">
                Get Assessment
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 bg-gradient-to-br from-emerald-50/50 to-teal-50/30 border-y-2 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What This Will Do For You
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <Card
                  key={idx}
                  className="border-2 border-gray-300 hover:border-emerald-500 transition-all duration-300 bg-white hover:shadow-lg hover:shadow-emerald-100/50"
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-xl flex items-center justify-center mb-4 border-2 border-emerald-500/20">
                      <Icon className="w-6 h-6 text-emerald-600" />
                    </div>
                    <div className="text-3xl font-bold text-emerald-600 mb-1">
                      {benefit.stat}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Key Industrial IoT Challenges We Address
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {challenges.map((challenge, idx) => (
              <Card
                key={idx}
                className="border-2 border-gray-300 hover:border-emerald-500 transition-all duration-300 bg-white hover:shadow-lg hover:shadow-emerald-100/50"
              >
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {challenge.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {challenge.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Phases */}
      <section className="py-16 bg-gradient-to-br from-emerald-50/50 to-teal-50/30 border-y-2 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Implementation Process
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {phases.map((phase, idx) => (
              <Card
                key={idx}
                className="border-2 border-gray-300 hover:border-emerald-500 transition-all duration-300 bg-white hover:shadow-lg hover:shadow-emerald-100/50"
              >
                <CardContent className="p-6">
                  <div className="text-4xl font-bold text-emerald-600/20 mb-3">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {phase.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{phase.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-emerald-600 to-teal-600 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Transform Your Data Lake Today
          </h2>
          <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto">
            Start your journey with our professional services team
          </p>

          <Link href="/contact">
            <Button className="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all">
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
