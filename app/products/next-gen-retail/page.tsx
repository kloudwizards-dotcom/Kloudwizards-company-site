/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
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
      //   stat: "40%",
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
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white py-14 md:py-16">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-cyan-50/20"></div>
        <div className="absolute inset-0 opacity-[0.02]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #2a93cb 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2a93cb]/10 to-[#66c6e0]/10 border border-[#66c6e0]/20 text-[#2a93cb] px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Vyapaar Setu - Omnichannel Retail Platform
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight text-gray-900">
              Your Intelligent Bridge to{" "}
              <span className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] bg-clip-text text-transparent">
                Open Commerce
              </span>
            </h1>

            <p className="text-base sm:text-lg text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto">
              Vyapaar Setu connects your business seamlessly to India&apos;s
              Open Network. Aggregate, transact, and grow with the next
              generation of digital retail powered by smart AI and unmatched
              network reach.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/schedule-demo">
                <Button className="bg-[#2a93cb] hover:bg-[#2a93cb]/90 text-white px-8 py-6 text-base font-semibold w-full sm:w-auto">
                  Schedule a Demo
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  className="border-2 border-[#2a93cb] text-[#2a93cb] px-8 py-6 text-base font-semibold hover:bg-[#2a93cb]/5 w-full sm:w-auto bg-white"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Network Aggregation Section */}
      <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] text-white px-4 py-1 rounded-full text-sm font-semibold mb-3">
              Capability 1
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Network Aggregation
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Seamlessly connect all your retail systems under one unified
              platform
            </p>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-8 max-w-3xl mx-auto">
            <div className="space-y-4">
              {networkFeatures.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#2a93cb] flex-shrink-0 mt-0.5" />
                  <p className="text-base text-gray-700">{feature.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Unified Customer Experience Section */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] text-white px-4 py-1 rounded-full text-sm font-semibold mb-3">
              Capability 2
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Unified Customer Experience
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Deliver consistent experience across all touchpoints
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {customerExperience.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className="group relative bg-white border-2 border-gray-200 hover:border-[#2a93cb] rounded-xl p-6 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 rounded-lg flex items-center justify-center mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                    <Icon className="w-6 h-6 text-[#2a93cb] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] rounded-b-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Smart Inventory Management Section */}
      <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] text-white px-4 py-1 rounded-full text-sm font-semibold mb-3">
              Capability 3
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Smart Inventory Management
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              AI-powered inventory optimization across all locations
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {inventoryFeatures.map((feature: any, idx: any) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className="group relative bg-white border-2 border-gray-200 hover:border-[#2a93cb] rounded-xl p-6 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 rounded-lg flex items-center justify-center mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                    <Icon className="w-6 h-6 text-[#2a93cb] group-hover:text-white transition-colors" />
                  </div>
                  {feature.stat && (
                    <div className="text-3xl font-bold text-[#2a93cb] mb-2">
                      {feature.stat}
                    </div>
                  )}
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] rounded-b-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Analytics & Insights Section */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] text-white px-4 py-1 rounded-full text-sm font-semibold mb-3">
              Capability 4
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Analytics & Insights
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Data-driven decision making for revenue growth
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {analyticsFeatures.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className="group relative bg-white border-2 border-gray-200 hover:border-[#2a93cb] rounded-xl p-6 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 rounded-lg flex items-center justify-center mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                    <Icon className="w-6 h-6 text-[#2a93cb] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] rounded-b-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Business Impact Section */}
      <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Business Impact
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Measurable results that drive retail transformation
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {businessImpact.map((impact, idx) => {
              const Icon = impact.icon;
              return (
                <div key={idx} className="group relative">
                  <div className="bg-white border-2 border-gray-200 hover:border-[#2a93cb] rounded-xl p-8 text-center transition-all duration-300 hover:shadow-lg h-full">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                      <Icon className="w-8 h-8 md:w-10 md:h-10 text-[#2a93cb] group-hover:text-white transition-colors" />
                    </div>
                    <div className="text-3xl md:text-4xl font-bold text-[#2a93cb] mb-2">
                      {impact.stat}
                    </div>
                    <p className="text-xs md:text-sm text-gray-600">
                      {impact.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology Architecture Section */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Technology Architecture
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Built on enterprise-grade technology stack for scalability and
              performance
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {techStack.map((tech, idx) => {
              const Icon = tech.icon;
              return (
                <div
                  key={idx}
                  className="group relative bg-white border-2 border-gray-200 hover:border-[#2a93cb] rounded-xl p-6 text-center transition-all duration-300 hover:shadow-lg"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 rounded-lg flex items-center justify-center mb-4 mx-auto group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                    <Icon className="w-6 h-6 text-[#2a93cb] group-hover:text-white transition-colors" />
                  </div>
                  <p className="text-sm font-semibold text-gray-900">
                    {tech.name}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Target Industries Section */}
      <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Target Industries
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Tailored solutions for diverse retail sectors
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, idx) => {
              const Icon = industry.icon;
              return (
                <div
                  key={idx}
                  className="group relative bg-white border-2 border-gray-200 hover:border-[#2a93cb] rounded-xl p-6 text-center transition-all duration-300 hover:shadow-lg"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 rounded-lg flex items-center justify-center mb-4 mx-auto group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                    <Icon className="w-6 h-6 text-[#2a93cb] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {industry.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {industry.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14 bg-gradient-to-r from-[#2a93cb] to-[#66c6e0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
            Ready to Transform Your Retail Business?
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            See how Vyapaar Setu can unify your channels and drive growth
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/schedule-demo">
              <Button className="bg-white text-[#2a93cb] hover:bg-gray-100 px-8 py-6 text-base font-semibold w-full sm:w-auto">
                Schedule a Demo
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                className="border-2 border-white text-white px-8 py-6 text-base font-semibold hover:bg-white/10 bg-transparent w-full sm:w-auto"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
