"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  Leaf,
  Droplets,
  Thermometer,
  CheckCircle2,
  Sparkles,
  TrendingUp,
} from "lucide-react";

export default function IoTPage() {
  const features = [
    {
      icon: Thermometer,
      title: "Automated Environmental Control",
      description:
        "Monitor and regulate temperature, humidity, light levels, and CO₂ concentration for optimal growing conditions",
      benefit: "10-15% increase in crop yield",
    },
    {
      icon: Droplets,
      title: "Intelligent Water & Fertilizer Management",
      description:
        "Track soil health metrics including pH, NPK content, and electrical conductivity for precision irrigation",
      benefit: "30-50% reduction in water waste",
    },
    {
      icon: Leaf,
      title: "Air Quality & Environmental Monitoring",
      description:
        "Real-time air quality tracking with automated adjustments to prevent fungal and bacterial growth",
      benefit: "Prevents crop diseases effectively",
    },
    {
      icon: TrendingUp,
      title: "Real-Time Analytics Dashboard",
      description:
        "Mobile and web dashboards for remote monitoring with instant alerts for abnormal conditions",
      benefit: "24/7 farm visibility",
    },
  ];

  const technologies = [
    {
      title: "LoRaWAN Connectivity",
      description:
        "Low-power, long-range wireless communication for distributed sensor networks",
      items: ["LoRa Collectors", "LoRa Gateway", "Wi-Fi Backbone Network"],
    },
    {
      title: "Advanced Sensors",
      description:
        "Precision sensors for comprehensive environmental and soil monitoring",
      items: [
        "Temperature & Humidity Sensors",
        "Soil pH Sensors",
        "NPK Sensors",
      ],
    },
    {
      title: "Cloud Integration",
      description:
        "Seamless data flow from edge devices to cloud analytics platform",
      items: [
        "Real-time Data Ingestion",
        "Time-series Analytics",
        "Automated Alerts",
      ],
    },
    {
      title: "Automation & Control",
      description:
        "Intelligent systems for automated environmental adjustments",
      items: [
        "Cooling Systems",
        "Ventilation Control",
        "Irrigation Management",
      ],
    },
  ];

  const benefits = [
    { metric: "10-15%", label: "Increase in crop yield" },
    { metric: "30-50%", label: "Reduction in water waste" },
    { metric: "100%", label: "Consistent produce quality" },
    { metric: "24/7", label: "Remote monitoring capability" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white py-16 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50/40 via-white to-lime-50/30"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-green-100/20 to-lime-100/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500/10 to-lime-500/10 border-2 border-green-500/30 text-green-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4" />
              Smart Greenhouse IoT Solution
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight text-gray-900">
              IoT-Powered{" "}
              <span className="bg-gradient-to-r from-green-600 via-lime-600 to-green-600 bg-clip-text text-transparent">
                Smart Greenhouse
              </span>{" "}
              Solutions
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
              Revolutionize agriculture with real-time monitoring, automated
              environmental control, and AI-driven insights for sustainable
              farming.
            </p>

            <Link href="/contact">
              <Button className="bg-gradient-to-r from-green-600 to-lime-600 hover:from-green-600/90 hover:to-lime-600/90 text-white px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all">
                Explore Solution
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 bg-gradient-to-br from-green-50/50 to-lime-50/30 border-y-2 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Core Features & Benefits
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={idx}
                  className="border-2 border-gray-300 hover:border-green-500 transition-all duration-300 bg-white hover:shadow-lg hover:shadow-green-100/50"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-500/10 to-lime-500/10 rounded-xl flex items-center justify-center flex-shrink-0 border-2 border-green-500/20">
                        <Icon className="w-6 h-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-3">
                          {feature.description}
                        </p>
                        <div className="flex items-center gap-2 text-sm font-semibold text-green-600">
                          <CheckCircle2 className="w-4 h-4" />
                          {feature.benefit}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Metrics */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Proven Results
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, idx) => (
              <Card
                key={idx}
                className="border-2 border-gray-300 hover:border-green-500 transition-all duration-300 bg-white hover:shadow-lg hover:shadow-green-100/50"
              >
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-green-600 mb-2">
                    {benefit.metric}
                  </div>
                  <p className="text-gray-600 font-medium">{benefit.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-16 bg-gradient-to-br from-green-50/50 to-lime-50/30 border-y-2 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Technology Stack
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Integrated IoT platform with cloud connectivity and AI-driven
              automation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {technologies.map((tech, idx) => (
              <Card
                key={idx}
                className="border-2 border-gray-300 hover:border-green-500 transition-all duration-300 bg-white hover:shadow-lg hover:shadow-green-100/50"
              >
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {tech.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {tech.description}
                  </p>
                  <ul className="space-y-2">
                    {tech.items.map((item, iIdx) => (
                      <li
                        key={iIdx}
                        className="flex items-start gap-2 text-sm text-gray-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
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
      <section className="py-16 bg-gradient-to-r from-green-600 to-lime-600 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Transform Your Farming Operations
          </h2>
          <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto">
            Join the agricultural revolution with IoT-powered smart greenhouse
            solutions
          </p>

          <Link href="/contact">
            <Button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all">
              Request Demo
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
