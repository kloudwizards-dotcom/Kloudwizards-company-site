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
  CheckCircle,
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

      <section className="relative overflow-hidden bg-white dark:bg-[#0a0a0a] py-16 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50/40 via-white to-lime-50/30 dark:from-green-950/20 dark:via-[#0a0a0a] dark:to-lime-950/10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-green-100/20 to-lime-100/10 dark:from-green-900/10 dark:to-lime-900/5 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* TEXT */}
            <div className="text-center md:text-left max-w-xl mx-auto md:mx-0">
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
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-10 leading-relaxed max-w-2xl mx-auto md:mx-0">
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
            {/* IMAGE */}
            <div className="flex justify-center items-center">
              <Image
                src="/iot-farming.png"
                alt="Intelligent Greenhouse Solutions"
                width={600}
                height={400}
                className="rounded-xl shadow-lg w-full h-auto object-cover"
                priority
              />
            </div>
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
              Complete end-to-end IoT architecture from sensors to cloud
              dashboards with LoRaWAN connectivity and real-time monitoring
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
                  Wireless sensor nodes collecting environmental data with
                  long-range communication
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
                  Real-time dashboards and server-side APIs for monitoring and
                  control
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
              Streamline your industrial IoT operations with scalable data
              lakes, edge analytics, and AI-driven insights for smart
              manufacturing.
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
              Scalable, enterprise-grade architecture leveraging Google Cloud
              Platform for real-time IoT data processing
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
      <section>
        {/* Case Study Section - UPDATED */}
        <section className="py-20 bg-white dark:bg-[#0a0a0a] border-y-2 border-gray-200 dark:border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500/10 to-lime-500/10 dark:from-green-500/20 dark:to-lime-500/20 border border-green-500/20 dark:border-green-500/30 text-green-600 dark:text-green-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                Real-World Implementation
              </div>

              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Greenhouse IoT Solution in Action
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                Transforming modern agriculture with IoT-based smart monitoring,
                automation, and sustainable resource management
              </p>
            </div>

            {/* Challenge & Solution Overview */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <Card className="border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a1a1a] hover:shadow-lg hover:shadow-red-100/50 dark:hover:shadow-red-900/20 transition-all">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    The Challenge
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    With increasing global population and diminishing arable
                    land, conventional farming methods are proving inefficient
                    due to excessive resource consumption and susceptibility to
                    climate change.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Inefficient resource consumption",
                      "Vulnerability to climate fluctuations",
                      "Inconsistent crop quality",
                      "Manual monitoring limitations",
                    ].map((challenge, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0" />
                        {challenge}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 border-green-500 dark:border-green-400 bg-white dark:bg-[#1a1a1a] hover:shadow-lg hover:shadow-green-100/50 dark:hover:shadow-green-900/20 transition-all">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    The Solution
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    IoT-based smart greenhouse solution integrating technology,
                    big data analytics, and AI for precise environmental control
                    and optimal crop growth.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Real-time environmental monitoring",
                      "Automated climate adjustments",
                      "Intelligent resource management",
                      "Remote monitoring capabilities",
                    ].map((solution, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                        {solution}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Implementation Details */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                Implementation Highlights
              </h3>

              <div className="grid md:grid-cols-3 gap-6">
                {/* Temperature & Humidity */}
                <Card className="border-2 border-gray-200 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-400 transition-all bg-white dark:bg-[#1a1a1a] hover:shadow-lg hover:shadow-green-100/50 dark:hover:shadow-green-900/20">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500/10 to-lime-500/10 dark:from-green-500/20 dark:to-lime-500/20 rounded-xl flex items-center justify-center mb-4 border-2 border-green-500/20 dark:border-green-500/30">
                      <Thermometer className="w-6 h-6 text-green-600 dark:text-green-400" />
                    </div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-3">
                      Temperature & Humidity Control
                    </h4>
                    <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
                      <p>
                        <span className="font-semibold">Range:</span> -40°C to
                        80°C, 0-100% RH
                      </p>
                      <p>
                        <span className="font-semibold">Deployment:</span>{" "}
                        Sensors placed 50cm above crop canopy (1 per 200㎡)
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-lime-50 dark:from-green-950/20 dark:to-lime-950/10 p-3 rounded-lg border border-green-200 dark:border-green-800">
                      <p className="text-xs text-gray-700 dark:text-gray-300">
                        <span className="font-semibold">Automated Action:</span>{" "}
                        When temperature exceeds 30°C, cooling curtain
                        activates. If humidity surpasses 85%, top windows open
                        for ventilation.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Soil Health */}
                <Card className="border-2 border-gray-200 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-400 transition-all bg-white dark:bg-[#1a1a1a] hover:shadow-lg hover:shadow-green-100/50 dark:hover:shadow-green-900/20">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500/10 to-lime-500/10 dark:from-green-500/20 dark:to-lime-500/20 rounded-xl flex items-center justify-center mb-4 border-2 border-green-500/20 dark:border-green-500/30">
                      <Leaf className="w-6 h-6 text-green-600 dark:text-green-400" />
                    </div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-3">
                      Soil Health Monitoring
                    </h4>
                    <div className="space-y-2 text-sm mb-4">
                      <div className="flex items-start gap-2">
                        <span className="font-semibold text-gray-700 dark:text-gray-300">
                          pH Sensor:
                        </span>
                        <span className="text-gray-600 dark:text-gray-400">
                          0-14 pH, ±0.1 accuracy
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="font-semibold text-gray-700 dark:text-gray-300">
                          NPK Sensor:
                        </span>
                        <span className="text-gray-600 dark:text-gray-400">
                          0-2000 mg/kg, 1 mg/kg accuracy
                        </span>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-lime-50 dark:from-green-950/20 dark:to-lime-950/10 p-3 rounded-lg border border-green-200 dark:border-green-800">
                      <p className="text-xs text-gray-700 dark:text-gray-300">
                        <span className="font-semibold">Result:</span> 30-50%
                        reduction in water and fertilizer waste, prevents soil
                        degradation
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Air Quality */}
                <Card className="border-2 border-gray-200 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-400 transition-all bg-white dark:bg-[#1a1a1a] hover:shadow-lg hover:shadow-green-100/50 dark:hover:shadow-green-900/20">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500/10 to-lime-500/10 dark:from-green-500/20 dark:to-lime-500/20 rounded-xl flex items-center justify-center mb-4 border-2 border-green-500/20 dark:border-green-500/30">
                      <Droplets className="w-6 h-6 text-green-600 dark:text-green-400" />
                    </div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-3">
                      Air Quality Management
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                        Misting system activates above 30°C
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                        Humidifiers trigger when moisture drops
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                        Exhaust fans activate for high CO₂
                      </li>
                    </ul>
                    <div className="bg-gradient-to-br from-green-50 to-lime-50 dark:from-green-950/20 dark:to-lime-950/10 p-3 rounded-lg border border-green-200 dark:border-green-800">
                      <p className="text-xs text-gray-700 dark:text-gray-300">
                        <span className="font-semibold">Benefit:</span> Prevents
                        fungal and bacterial growth, ensuring optimal
                        microclimate
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Dashboard Features */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                IoT Cloud Platform Features
              </h3>

              <Card className="border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a1a1a]">
                <CardContent className="p-8">
                  <div className="grid md:grid-cols-3 gap-8">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-green-500/10 to-lime-500/10 dark:from-green-500/20 dark:to-lime-500/20 rounded-xl flex items-center justify-center mx-auto mb-4 border-2 border-green-500/20 dark:border-green-500/30">
                        <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400" />
                      </div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                        Data Analytics & Reporting
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Provides insights for better decision-making with
                        comprehensive data visualization
                      </p>
                    </div>

                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-green-500/10 to-lime-500/10 dark:from-green-500/20 dark:to-lime-500/20 rounded-xl flex items-center justify-center mx-auto mb-4 border-2 border-green-500/20 dark:border-green-500/30">
                        <Cloud className="w-8 h-8 text-green-600 dark:text-green-400" />
                      </div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                        Mobile & Web Dashboard
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Track parameters and adjust settings remotely via
                        intuitive interface
                      </p>
                    </div>

                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-green-500/10 to-lime-500/10 dark:from-green-500/20 dark:to-lime-500/20 rounded-xl flex items-center justify-center mx-auto mb-4 border-2 border-green-500/20 dark:border-green-500/30">
                        <Sparkles className="w-8 h-8 text-green-600 dark:text-green-400" />
                      </div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                        Alerts & Notifications
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Instant alerts for abnormal conditions ensuring timely
                        interventions
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Results & Impact */}
            <div className="bg-gradient-to-br from-green-600 to-lime-600 dark:from-green-700 dark:to-lime-700 rounded-2xl p-8 md:p-12 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                    backgroundSize: "24px 24px",
                  }}
                ></div>
              </div>

              <div className="relative z-10">
                <h3 className="text-3xl font-bold text-white mb-8 text-center">
                  Measurable Impact & Results
                </h3>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                    <div className="text-4xl font-bold text-white mb-2">
                      10-15%
                    </div>
                    <p className="text-white/90 font-medium">
                      Increase in crop yield with consistent quality in sugar
                      content and fruit shape
                    </p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                    <div className="text-4xl font-bold text-white mb-2">
                      30-50%
                    </div>
                    <p className="text-white/90 font-medium">
                      Reduction in water and fertilizer waste through
                      intelligent management
                    </p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                    <div className="text-4xl font-bold text-white mb-2">
                      100%
                    </div>
                    <p className="text-white/90 font-medium">
                      Prevention of fungal and bacterial growth with optimal
                      microclimate control
                    </p>
                  </div>
                </div>

                <div className="mt-8 text-center">
                  <p className="text-white/90 text-lg italic">
                    &quot;IoT-powered greenhouse solutions transform modern
                    agriculture by optimizing growing conditions, automating
                    resource management, and reducing environmental
                    impact.&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ACCELERATE YOUR DIGITAL TRANSFORMATION SECTION */}
        <section className="relative py-20 overflow-hidden bg-gradient-to-b from-white to-green-50/30 dark:from-gray-900 dark:to-black dark:dark:from-[#0f0f0f] dark:to-[#000000]">
          <style>{`
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    @keyframes slideInLeft {
      from {
        opacity: 0;
        transform: translateX(-30px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
    
    .section-title { animation: fadeInUp 0.6s ease-out; }
    .section-desc { animation: fadeInUp 0.6s ease-out 0.1s forwards; opacity: 0; }
    .section-button { animation: fadeInUp 0.6s ease-out 0.2s forwards; opacity: 0; }
    .section-highlight { animation: slideInLeft 0.6s ease-out 0.3s forwards; opacity: 0; }
  `}</style>

          <div className="absolute inset-0 opacity-[0.03] dark:opacity-20">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, #22c55e 1px, transparent 0)`,
                backgroundSize: "50px 50px",
              }}
            ></div>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center py-12">
              {/* LEFT CONTENT */}
              <div>
                <h2 className="section-title text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight text-gray-900 dark:text-white">
                  Accelerate Your Digital{" "}
                  <span className="bg-gradient-to-r from-green-600 dark:from-green-400 via-lime-600 dark:via-lime-400 to-green-600 dark:to-green-400 bg-clip-text text-transparent">
                    Transformation with IoT
                  </span>
                </h2>

                <p className="section-desc text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed max-w-lg">
                  KloudWizard&apos;s IoT solutions bring intelligence,
                  automation, and scalability to every operation. Transform data
                  into actionable insights for sustainable growth.
                </p>

                <div className="section-button flex flex-col sm:flex-row gap-4">
                  <Link href="/contact">
                    <Button className="bg-gradient-to-r from-green-600 to-lime-600 hover:from-green-600/90 hover:to-lime-600/90 dark:from-green-500 dark:to-lime-500 dark:hover:from-green-500/90 dark:hover:to-lime-500/90 text-white px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all">
                      Request Demo
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                  <Link href="#solutions">
                    <Button
                      variant="outline"
                      className="border-2 border-green-600 dark:border-white text-green-600 dark:text-white hover:bg-green-50 dark:hover:bg-white/10 px-8 py-6 text-base font-semibold"
                    >
                      Explore Solutions
                    </Button>
                  </Link>
                </div>
              </div>

              {/* RIGHT HIGHLIGHT BOX */}
              <div className="section-highlight">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/15 dark:from-green-500/20 to-lime-500/10 dark:to-lime-500/20 rounded-2xl blur-xl"></div>

                  <div className="relative bg-gradient-to-br from-green-50 dark:from-green-900/40 to-lime-50 dark:to-lime-900/20 backdrop-blur-sm border-2 border-green-200 dark:border-green-500/30 rounded-2xl p-8 overflow-hidden">
                    {/* Animated background grid */}
                    <div className="absolute inset-0 opacity-[0.05] dark:opacity-10">
                      <div
                        className="absolute inset-0"
                        style={{
                          backgroundImage: `linear-gradient(0deg, transparent 24%, rgba(34, 197, 94, 0.5) 25%, rgba(34, 197, 94, 0.5) 26%, transparent 27%, transparent 74%, rgba(34, 197, 94, 0.5) 75%, rgba(34, 197, 94, 0.5) 76%, transparent 77%, transparent),
                                    linear-gradient(90deg, transparent 24%, rgba(34, 197, 94, 0.5) 25%, rgba(34, 197, 94, 0.5) 26%, transparent 27%, transparent 74%, rgba(34, 197, 94, 0.5) 75%, rgba(34, 197, 94, 0.5) 76%, transparent 77%, transparent)`,
                          backgroundSize: "50px 50px",
                        }}
                      ></div>
                    </div>

                    <div className="relative z-10 space-y-6">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                        Why Choose Our IoT Solutions?
                      </h3>

                      {[
                        {
                          title: "Real-time Monitoring",
                          desc: "Track your operations with live dashboards and instant alerts",
                        },
                        {
                          title: "Automated Control",
                          desc: "Reduce manual work with intelligent automation and rules",
                        },
                        {
                          title: "AI-Driven Insights",
                          desc: "Predictive analytics for smarter decision making",
                        },
                        {
                          title: "Scalable Infrastructure",
                          desc: "Grow from 1 device to millions without infrastructure changes",
                        },
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3 group">
                          <div className="w-8 h-8 bg-gradient-to-br from-green-600 dark:from-green-400 to-lime-600 dark:to-lime-400 rounded-lg flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform shadow-sm">
                            <CheckCircle className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900 dark:text-white mb-1">
                              {item.title}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* BOTTOM STATS */}
            <div className="mt-16 grid sm:grid-cols-3 gap-6 pt-12 border-t border-gray-200 dark:border-gray-700/50">
              {[
                { value: "500+", label: "Active Deployments" },
                { value: "99.9%", label: "System Uptime" },
                { value: "50%", label: "Cost Reduction" },
              ].map((stat, idx) => (
                <div key={idx} className="text-center group">
                  <p className="text-4xl font-bold bg-gradient-to-r from-green-600 dark:from-green-400 to-lime-600 dark:to-lime-400 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform">
                    {stat.value}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </section>

      <Footer />
    </div>
  );
}
