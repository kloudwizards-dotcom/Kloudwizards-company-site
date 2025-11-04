/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  Network,
  Zap,
  RefreshCw,
  ShoppingCart,
  User,
  Gift,
  Package,
  Bot,
  Truck,
  TrendingUp,
  Lightbulb,
  DollarSign,
  Users,
  Clock,
  Target,
  Sparkles,
  Shirt,
  Monitor,
  ShoppingBag,
  Heart,
  CheckCircle2,
  Store,
  Smartphone,
  Globe,
} from "lucide-react";

export default function NextGenRetailPage() {
  const networkFeatures = [
    {
      title: "Connect disparate POS, e-commerce, inventory systems",
    },
    {
      title: "Single API for multiple retail networks",
    },
    {
      title: "Real-time synchronization",
    },
  ];

  const customerExperience = [
    {
      icon: ShoppingCart,
      title: "Omnichannel Shopping",
      description: "Browse online, buy in-store, return anywhere",
    },
    {
      icon: User,
      title: "360° Customer View",
      description: "Unified profiles across channels",
    },
    {
      icon: Gift,
      title: "Loyalty Integration",
      description: "Points work everywhere",
    },
  ];

  const inventoryFeatures: any = [
    {
      icon: Package,
      title: "Real-Time Visibility",
      description: "Across all locations",
    },
    {
      icon: Bot,
      title: "AI Demand Forecasting",
      description: "Reduction in stockouts",
    },
    {
      icon: Truck,
      title: "Optimized Fulfillment",
      description: "Ship from nearest location",
    },
  ];

  const analyticsFeatures = [
    {
      icon: TrendingUp,
      title: "Cross-Channel Attribution",
      description: "Understand customer journey",
    },
    {
      icon: Lightbulb,
      title: "Behavioral Analytics",
      description: "Personalization engine",
    },
    {
      icon: DollarSign,
      title: "Revenue Optimization",
      description: "Dynamic pricing",
    },
  ];

  const businessImpact = [
    {
      icon: Users,
      stat: "30%",
      label: "Increase in customer retention",
    },
    {
      icon: DollarSign,
      stat: "25%",
      label: "Growth in cross-channel sales",
    },
    {
      icon: Clock,
      stat: "50%",
      label: "Faster order fulfillment",
    },
    {
      icon: Target,
      stat: "2X",
      label: "Customer lifetime value",
    },
  ];

  const techStack = [
    { name: "Microservices on GCP/Azure", icon: Network },
    { name: "Real-time event streaming (Kafka)", icon: Zap },
    { name: "GraphQL API layer", icon: RefreshCw },
    { name: "React/React Native frontend", icon: Monitor },
  ];

  const industries = [
    {
      icon: Shirt,
      title: "Fashion & Apparel",
      description: "Unified inventory across stores and online",
    },
    {
      icon: Monitor,
      title: "Electronics Retail",
      description: "Real-time stock updates and pricing",
    },
    {
      icon: ShoppingBag,
      title: "Grocery & FMCG",
      description: "Fresh inventory management and fulfillment",
    },
    {
      icon: Heart,
      title: "Pharmacy Chains",
      description: "Prescription tracking across locations",
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a]">
      <Header />

      {/* Hero Section with Animation */}
      <section className="relative overflow-hidden bg-white dark:bg-[#0a0a0a] py-14 md:py-16">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/20 to-cyan-50/10 dark:from-blue-950/10 dark:to-cyan-950/5"></div>
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #2a93cb 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 border border-[#66c6e0]/20 dark:border-[#66c6e0]/30 text-[#2a93cb] dark:text-[#66c6e0] px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                Vyapaar Setu - Omnichannel Retail Platform
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight text-gray-900 dark:text-white">
                Your Intelligent Bridge to{" "}
                <span className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] bg-clip-text text-transparent">
                  Open Commerce
                </span>
              </h1>

              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-7 leading-relaxed">
                Vyapaar Setu connects your business seamlessly to India&apos;s
                Open Network. Aggregate, transact, and grow with the next
                generation of digital retail powered by smart AI.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start">
                <Link href="/contact">
                  <Button className="bg-[#2a93cb] hover:bg-[#2a93cb]/90 dark:bg-[#66c6e0] dark:hover:bg-[#66c6e0]/90 text-white dark:text-gray-900 px-7 py-5 text-sm font-semibold w-full sm:w-auto">
                    Contact Us
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Retail Network Visualization - Light & Dark Mode Compatible */}
            <div className="hidden lg:flex justify-center items-center">
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-3xl blur-3xl"></div>

                {/* Light mode: white background, Dark mode: dark background */}
                <div className="relative bg-white dark:bg-gradient-to-br dark:from-gray-900/90 dark:to-gray-800/95 rounded-2xl p-8 border-2 border-gray-200 dark:border-gray-700/50 shadow-xl dark:shadow-none">
                  <div className="grid grid-cols-2 gap-4">
                    {/* Physical Stores */}
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-700 dark:to-slate-600 rounded-xl p-4 border border-[#2a93cb]/20 dark:border-[#66c6e0]/40 hover:shadow-md transition-all">
                      <Store className="w-8 h-8 text-[#2a93cb] dark:text-[#66c6e0] mb-2" />
                      <div className="text-xs font-bold text-gray-900 dark:text-white">Physical Stores</div>
                      <div className="text-xs text-gray-600 dark:text-gray-300">POS Systems</div>
                    </div>

                    {/* Mobile App */}
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-700 dark:to-slate-600 rounded-xl p-4 border border-[#2a93cb]/20 dark:border-[#66c6e0]/40 hover:shadow-md transition-all">
                      <Smartphone className="w-8 h-8 text-[#2a93cb] dark:text-[#66c6e0] mb-2" />
                      <div className="text-xs font-bold text-gray-900 dark:text-white">Mobile App</div>
                      <div className="text-xs text-gray-600 dark:text-gray-300">iOS & Android</div>
                    </div>

                    {/* E-commerce */}
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-700 dark:to-slate-600 rounded-xl p-4 border border-[#2a93cb]/20 dark:border-[#66c6e0]/40 hover:shadow-md transition-all">
                      <Globe className="w-8 h-8 text-[#2a93cb] dark:text-[#66c6e0] mb-2" />
                      <div className="text-xs font-bold text-gray-900 dark:text-white">E-commerce</div>
                      <div className="text-xs text-gray-600 dark:text-gray-300">Web Platform</div>
                    </div>

                    {/* Inventory */}
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-700 dark:to-slate-600 rounded-xl p-4 border border-[#2a93cb]/20 dark:border-[#66c6e0]/40 hover:shadow-md transition-all">
                      <Package className="w-8 h-8 text-[#2a93cb] dark:text-[#66c6e0] mb-2" />
                      <div className="text-xs font-bold text-gray-900 dark:text-white">Inventory</div>
                      <div className="text-xs text-gray-600 dark:text-gray-300">Real-time</div>
                    </div>
                  </div>

                  {/* Unified Platform */}
                  <div className="mt-4 bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-all">
                    <Network className="w-8 h-8 text-white mx-auto mb-2" />
                    <div className="text-sm font-bold text-white">Unified Platform</div>
                  </div>
                </div>
              </div>
            </div>


          </div>
        </div>
      </section>

      {/* Network Aggregation Section */}
      <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20 dark:from-blue-950/10 dark:to-cyan-950/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] text-white px-4 py-1 rounded-full text-sm font-semibold mb-3">
              Capability 1
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Network Aggregation
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Seamlessly connect all your retail systems under one unified platform
            </p>
          </div>

          <Card className="border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a1a1a] max-w-3xl mx-auto">
            <CardContent className="p-8">
              <div className="space-y-4">
                {networkFeatures.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#2a93cb] dark:text-[#66c6e0] flex-shrink-0 mt-0.5" />
                    <p className="text-base text-gray-700 dark:text-gray-300">{feature.title}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Unified Customer Experience Section */}
      <section className="py-14 bg-white dark:bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] text-white px-4 py-1 rounded-full text-sm font-semibold mb-3">
              Capability 2
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Unified Customer Experience
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Deliver consistent experience across all touchpoints
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {customerExperience.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={idx}
                  className="group border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 hover:shadow-lg bg-white dark:bg-[#1a1a1a]"
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-lg flex items-center justify-center mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                      <Icon className="w-6 h-6 text-[#2a93cb] dark:text-[#66c6e0] group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Smart Inventory Management Section */}
      <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20 dark:from-blue-950/10 dark:to-cyan-950/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] text-white px-4 py-1 rounded-full text-sm font-semibold mb-3">
              Capability 3
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Smart Inventory Management
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              AI-powered inventory optimization across all locations
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {inventoryFeatures.map((feature: any, idx: any) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={idx}
                  className="group border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 hover:shadow-lg bg-white dark:bg-[#1a1a1a]"
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-lg flex items-center justify-center mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                      <Icon className="w-6 h-6 text-[#2a93cb] dark:text-[#66c6e0] group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Analytics & Insights Section */}
      <section className="py-14 bg-white dark:bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] text-white px-4 py-1 rounded-full text-sm font-semibold mb-3">
              Capability 4
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Analytics & Insights
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Data-driven decision making for revenue growth
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {analyticsFeatures.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={idx}
                  className="group border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 hover:shadow-lg bg-white dark:bg-[#1a1a1a]"
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-lg flex items-center justify-center mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                      <Icon className="w-6 h-6 text-[#2a93cb] dark:text-[#66c6e0] group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Business Impact Section */}
      <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20 dark:from-blue-950/10 dark:to-cyan-950/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Business Impact
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Measurable results that drive retail transformation
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {businessImpact.map((impact, idx) => {
              const Icon = impact.icon;
              return (
                <div
                  key={idx}
                  className="group relative border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] rounded-xl p-6 text-center transition-all duration-300 bg-white dark:bg-[#1a1a1a] hover:shadow-lg"
                >
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb] to-[#66c6e0] rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="text-4xl md:text-5xl font-bold text-[#2a93cb] dark:text-[#66c6e0] mb-3">
                      {impact.stat}
                    </div>
                    <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {impact.label}
                    </p>
                  </div>

                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[98%] h-1 overflow-hidden rounded-full">
                    <div className="h-full bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology Architecture Section */}
      <section className="py-14 bg-white dark:bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Technology Architecture
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Built on enterprise-grade technology stack
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {techStack.map((tech, idx) => {
              const Icon = tech.icon;
              return (
                <Card
                  key={idx}
                  className="group border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 hover:shadow-lg bg-white dark:bg-[#1a1a1a] text-center"
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-lg flex items-center justify-center mb-4 mx-auto group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                      <Icon className="w-6 h-6 text-[#2a93cb] dark:text-[#66c6e0] group-hover:text-white transition-colors" />
                    </div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {tech.name}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Target Industries Section */}
      <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20 dark:from-blue-950/10 dark:to-cyan-950/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Target Industries
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Tailored solutions for diverse retail sectors
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, idx) => {
              const Icon = industry.icon;
              return (
                <Card
                  key={idx}
                  className="group border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 hover:shadow-lg bg-white dark:bg-[#1a1a1a] text-center"
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-lg flex items-center justify-center mb-4 mx-auto group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                      <Icon className="w-6 h-6 text-[#2a93cb] dark:text-[#66c6e0] group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {industry.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {industry.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14 bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] dark:from-[#1a5f7d] dark:to-[#3a8fa3] relative overflow-hidden">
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
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
            Ready to Transform Your Retail Business?
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            See how Vyapaar Setu can unify your channels and drive growth
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="bg-white text-[#2a93cb] hover:bg-gray-100 px-8 py-6 text-base font-semibold w-full sm:w-auto shadow-lg hover:shadow-xl transition-all">
                Contact Us
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
