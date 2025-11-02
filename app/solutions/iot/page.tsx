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
  Database,
  Cloud,
  Cpu,
  Radio,
  Workflow,
  Network,
} from "lucide-react";
import Image from "next/image";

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

  const dataLakeUseCases = [
    [
      "Handling High Data Volume and Velocity",
      "Efficient ingestion and storage of high-frequency, granular IoT data streams in a reliable and cost-effective manner.",
    ],
    [
      "Interfacing with Proprietary OT Protocols",
      "Transformation of diverse industrial protocols into standard formats such as MQTT and OPC UA for unified data integration.",
    ],
    [
      "Advanced Data Processing Requirements",
      "Low-latency processing of time-series data for real-time aggregation, analytics, and pattern recognition.",
    ],
    [
      "ML-Ready Data Preparation and Analytics Enablement",
      "Scalable infrastructure to support AI/ML workloads with curated, high-quality data provisioning.",
    ],
    [
      "Scalable ML Development at the Edge",
      "Collaborative training and deployment of predictive models on edge devices using ML–IoT Ops.",
    ],
    [
      "Optimized Edge Deployment",
      "Streamlined deployment of data engineering and ML pipelines on compact edge hardware.",
    ],
    [
      "Robust Security and Governance",
      "Comprehensive frameworks enabling secure data handling and threat modeling across IoT layers.",
    ],
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a]">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white dark:bg-[#0a0a0a] py-16 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50/40 via-white to-lime-50/30 dark:from-green-950/20 dark:via-[#0a0a0a] dark:to-lime-950/10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-green-100/20 to-lime-100/10 dark:from-green-900/10 dark:to-lime-900/5 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500/10 to-lime-500/10 dark:from-green-500/20 dark:to-lime-500/20 border-2 border-green-500/30 dark:border-green-500/40 text-green-600 dark:text-green-400 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4" />
              Smart Greenhouse IoT Solution
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight text-gray-900 dark:text-white">
              IoT-Powered{" "}
              <span className="bg-gradient-to-r from-green-600 via-lime-600 to-green-600 dark:from-green-400 dark:via-lime-400 dark:to-green-400 bg-clip-text text-transparent">
                Smart Greenhouse
              </span>{" "}
              Solutions
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-10 leading-relaxed max-w-2xl mx-auto">
              Revolutionize agriculture with real-time monitoring, automated
              environmental control, and AI-driven insights for sustainable
              farming.
            </p>

            <Link href="/contact">
              <Button className="bg-gradient-to-r from-green-600 to-lime-600 hover:from-green-600/90 hover:to-lime-600/90 dark:from-green-500 dark:to-lime-500 dark:hover:from-green-500/90 dark:hover:to-lime-500/90 text-white px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all">
                Explore Solution
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* System Architecture Section - NEW */}
      <section className="py-20 bg-white dark:bg-[#0a0a0a] border-y-2 border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500/10 to-lime-500/10 dark:from-green-500/20 dark:to-lime-500/20 border border-green-500/20 dark:border-green-500/30 text-green-600 dark:text-green-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Network className="w-4 h-4" />
              IoT System Architecture
            </div>

            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Smart Greenhouse System Architecture
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Complete end-to-end IoT architecture from sensors to cloud dashboards with LoRaWAN connectivity and real-time monitoring
            </p>
          </div>

          {/* Architecture Diagram */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-gray-200 dark:border-gray-700 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-[#0f1729] dark:to-[#1a1a1a] p-6 mb-12">
            <Image
              src="/greenhouse-architecture.png"
              alt="Smart Greenhouse IoT System Architecture"
              width={1400}
              height={700}
              className="rounded-lg mx-auto w-full h-auto"
              priority
            />
          </div>

          {/* Architecture Components Breakdown */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-2 border-gray-200 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-400 transition-all bg-white dark:bg-[#1a1a1a]">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500/10 to-lime-500/10 dark:from-green-500/20 dark:to-lime-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Radio className="w-7 h-7 text-green-600 dark:text-green-400" />
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                  LoRa Collectors
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Wireless sensor nodes collecting environmental data with long-range communication
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-gray-200 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-400 transition-all bg-white dark:bg-[#1a1a1a]">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500/10 to-lime-500/10 dark:from-green-500/20 dark:to-lime-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Workflow className="w-7 h-7 text-green-600 dark:text-green-400" />
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                  OPC-UA Server
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Industrial protocol server for standardized data communication
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-gray-200 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-400 transition-all bg-white dark:bg-[#1a1a1a]">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500/10 to-lime-500/10 dark:from-green-500/20 dark:to-lime-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Database className="w-7 h-7 text-green-600 dark:text-green-400" />
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                  MQTT Broker
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Lightweight messaging protocol for IoT device communication
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-gray-200 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-400 transition-all bg-white dark:bg-[#1a1a1a]">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500/10 to-lime-500/10 dark:from-green-500/20 dark:to-lime-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Cloud className="w-7 h-7 text-green-600 dark:text-green-400" />
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                  ThingsBoard
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Real-time dashboards and server-side APIs for monitoring and control
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Key Features List */}
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-lime-50 dark:from-green-950/20 dark:to-lime-950/10 rounded-xl p-6 border-2 border-green-200 dark:border-green-800">
              <h4 className="font-bold text-gray-900 dark:text-white mb-4 text-lg">
                Monitored Parameters
              </h4>
              <ul className="space-y-2">
                {[
                  "Temperature & Relative Humidity",
                  "CO₂ Content Levels",
                  "Soil pH & NPK Values",
                  "Electrical Conductivity",
                  "Light Intensity",
                ].map((param, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0" />
                    {param}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-lime-50 dark:from-green-950/20 dark:to-lime-950/10 rounded-xl p-6 border-2 border-green-200 dark:border-green-800">
              <h4 className="font-bold text-gray-900 dark:text-white mb-4 text-lg">
                System Capabilities
              </h4>
              <ul className="space-y-2">
                {[
                  "Real-time Environmental Monitoring",
                  "Automated Heater & Fan Control",
                  "Remote Dashboard Access (PC & Mobile)",
                  "Integration with Existing PLCS & Devices",
                  "Scalable LoRaWAN Network",
                ].map((capability, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0" />
                    {capability}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 bg-gradient-to-br from-green-50/50 to-lime-50/30 dark:from-green-950/10 dark:to-lime-950/5 border-y-2 border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Core Features & Benefits
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={idx}
                  className="border-2 border-gray-300 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-400 transition-all duration-300 bg-white dark:bg-[#1a1a1a] hover:shadow-lg hover:shadow-green-100/50 dark:hover:shadow-green-900/20"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-500/10 to-lime-500/10 dark:from-green-500/20 dark:to-lime-500/20 rounded-xl flex items-center justify-center flex-shrink-0 border-2 border-green-500/20 dark:border-green-500/30">
                        <Icon className="w-6 h-6 text-green-600 dark:text-green-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                          {feature.description}
                        </p>
                        <div className="flex items-center gap-2 text-sm font-semibold text-green-600 dark:text-green-400">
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
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Proven Results
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, idx) => (
              <Card
                key={idx}
                className="border-2 border-gray-300 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-400 transition-all duration-300 bg-white dark:bg-[#1a1a1a] hover:shadow-lg hover:shadow-green-100/50 dark:hover:shadow-green-900/20"
              >
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold bg-gradient-to-r from-green-600 to-lime-600 dark:from-green-400 dark:to-lime-400 bg-clip-text text-transparent mb-2">
                    {benefit.metric}
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 font-medium">
                    {benefit.label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-16 bg-gradient-to-br from-green-50/50 to-lime-50/30 dark:from-green-950/10 dark:to-lime-950/5 border-y-2 border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Technology Stack
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Integrated IoT platform with cloud connectivity and AI-driven
              automation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {technologies.map((tech, idx) => (
              <Card
                key={idx}
                className="border-2 border-gray-300 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-400 transition-all duration-300 bg-white dark:bg-[#1a1a1a] hover:shadow-lg hover:shadow-green-100/50 dark:hover:shadow-green-900/20"
              >
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {tech.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                    {tech.description}
                  </p>
                  <ul className="space-y-2">
                    {tech.items.map((item, iIdx) => (
                      <li
                        key={iIdx}
                        className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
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

      {/* Manufacturing Data Lake Section */}
      <section className="py-20 bg-white dark:bg-[#0a0a0a] border-t-2 border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 border border-[#66c6e0]/20 dark:border-[#66c6e0]/30 text-[#2a93cb] dark:text-[#66c6e0] px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Database className="w-4 h-4" />
              Industrial IoT Data Platform
            </div>

            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Manufacturing Data Lake
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Streamline your industrial IoT operations with scalable data lakes,
              edge analytics, and AI-driven insights for smart manufacturing.
            </p>
          </div>

          {/* Key Challenges & Capabilities */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Key Capabilities & Solutions
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full border-2 border-gray-300 dark:border-gray-700 text-left text-sm rounded-lg overflow-hidden">
                <thead className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0]">
                  <tr>
                    <th className="border border-gray-300 dark:border-gray-700 px-6 py-4 font-semibold text-white w-1/2">
                      Use Case
                    </th>
                    <th className="border border-gray-300 dark:border-gray-700 px-6 py-4 font-semibold text-white">
                      Solution
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-[#1a1a1a]">
                  {dataLakeUseCases.map(([useCase, solution], idx) => (
                    <tr
                      key={idx}
                      className="border-t border-gray-200 dark:border-gray-700 hover:bg-blue-50/50 dark:hover:bg-gray-800/50 transition-colors"
                    >
                      <td className="border border-gray-200 dark:border-gray-700 px-6 py-4 text-gray-700 dark:text-gray-300 font-medium">
                        {useCase}
                      </td>
                      <td className="border border-gray-200 dark:border-gray-700 px-6 py-4 text-gray-600 dark:text-gray-400">
                        {solution}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* GCP Architecture Image */}
          <div className="text-center">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
              Manufacturing Data Lake Approach on GCP
            </h3>
            <div className="relative rounded-xl overflow-hidden shadow-2xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a1a1a] p-4">
              <Image
                src="/manufacturing-datalake-gcp.png"
                alt="Manufacturing Data Lake on GCP"
                width={1200}
                height={600}
                className="rounded-lg mx-auto"
                priority
              />
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Scalable, enterprise-grade architecture leveraging Google Cloud Platform for real-time IoT data processing
            </p>
          </div>

          {/* Technology Highlights */}
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            <Card className="border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all bg-white dark:bg-[#1a1a1a]">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Cloud className="w-7 h-7 text-[#2a93cb] dark:text-[#66c6e0]" />
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                  Cloud-Native Architecture
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Built on GCP for infinite scalability and reliability
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all bg-white dark:bg-[#1a1a1a]">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Cpu className="w-7 h-7 text-[#2a93cb] dark:text-[#66c6e0]" />
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                  Edge Computing
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Real-time processing at the edge for instant insights
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all bg-white dark:bg-[#1a1a1a]">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-7 h-7 text-[#2a93cb] dark:text-[#66c6e0]" />
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                  AI/ML Integration
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Advanced analytics and predictive maintenance
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-lime-600 dark:from-green-700 dark:to-lime-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: "32px 32px",
            }}
          ></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Transform Your Farming Operations
          </h2>
          <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto">
            Join the agricultural revolution with IoT-powered smart greenhouse
            solutions and manufacturing data platforms
          </p>

          <Link href="/contact">
            <Button className="bg-white text-green-600 hover:bg-gray-100 dark:text-green-700 px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all">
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
