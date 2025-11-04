"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  Search,
  Zap,
  Users,
  Clock,
  Target,
  Sparkles,
  BarChart3,
  Lightbulb,
  CheckCircle2,
  Database,
  TrendingUp,
  Shield,
  Gauge,
} from "lucide-react";

export default function EnterpriseSearchPage() {
  const features = [
    {
      icon: Search,
      title: "Deep Enterprise Search",
      description:
        "Search across all your data silos - databases, documents, emails, and more",
    },
    {
      icon: Zap,
      title: "Lightning Fast Results",
      description:
        "Get precise insights instantly, drafted and ready for action",
    },
    {
      icon: Users,
      title: "Break Down Silos",
      description:
        "Connect disparate systems and enable organization-wide knowledge sharing",
    },
    {
      icon: BarChart3,
      title: "Enhanced Decision Making",
      description:
        "Empower every team member with quick access to accurate information",
    },
    {
      icon: Clock,
      title: "Productivity Boost",
      description: "Drastically reduce time spent searching for information",
    },
    {
      icon: Lightbulb,
      title: "Better Customer Experience",
      description:
        "Enable faster problem resolution with instant access to customer data",
    },
  ];

  const benefits = [
    { icon: Clock, stat: "70%", label: "Reduction in search time" },
    { icon: Gauge, stat: "85%", label: "Improvement in decision speed" },
    { icon: Users, stat: "90%", label: "User satisfaction rate" },
    { icon: TrendingUp, stat: "3X", label: "Faster information discovery" },
  ];

  const useCases = [
    {
      title: "Customer Support",
      description:
        "Instantly find customer history, product information, and technical documents",
    },
    {
      title: "Legal & Compliance",
      description:
        "Search through contracts, policies, and regulatory documents with precision",
    },
    {
      title: "HR & Talent",
      description:
        "Quickly locate employee records, skills, and organizational knowledge",
    },
    {
      title: "Sales & Marketing",
      description:
        "Access customer insights, market data, and competitive intelligence instantly",
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a]">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white dark:bg-[#0a0a0a] py-14 md:py-16">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-cyan-50/20 dark:from-blue-950/10 dark:to-cyan-950/5"></div>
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
            <div className="mt-6">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 border border-[#66c6e0]/20 dark:border-[#66c6e0]/30 text-[#2a93cb] dark:text-[#66c6e0] px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                GyanSarathi - Enterprise Search
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight text-gray-900 dark:text-white">
                From Data Deluge to{" "}
                <span className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] bg-clip-text text-transparent">
                  Digital Deliverable
                </span>
              </h1>

              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-7 leading-relaxed">
                The agent that searches, synthesizes, and creates. Get the
                precise insight you need, instantly drafted and ready.
                Seamlessly search the deepest corners of your data.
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

            {/* Animated Search Visualization */}
            <div className="hidden lg:flex justify-center items-center">
              <div className="relative w-full max-w-md">
                {/* Glowing Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#2a93cb]/20 to-[#66c6e0]/20 dark:from-[#2a93cb]/30 dark:to-[#66c6e0]/30 rounded-3xl blur-3xl"></div>

                {/* Main Card */}
                <div className="relative bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 rounded-2xl p-8 border-2 border-gray-200 dark:border-gray-700">
                  {/* Search Bar Representation */}
                  <div className="bg-white dark:bg-[#1a1a1a] rounded-xl p-4 mb-6 border-2 border-[#2a93cb]/20 dark:border-[#66c6e0]/30 shadow-lg">
                    <div className="flex items-center gap-3">
                      <Search className="w-5 h-5 text-[#2a93cb] dark:text-[#66c6e0]" />
                      <div className="flex-1 h-2 bg-gradient-to-r from-[#2a93cb]/30 to-transparent rounded-full"></div>
                    </div>
                  </div>

                  {/* Data Sources Grid */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-white dark:bg-[#1a1a1a] rounded-lg p-3 border border-gray-200 dark:border-gray-700 flex items-center gap-2">
                      <Database className="w-4 h-4 text-[#2a93cb] dark:text-[#66c6e0]" />
                      <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                        Databases
                      </span>
                    </div>
                    <div className="bg-white dark:bg-[#1a1a1a] rounded-lg p-3 border border-gray-200 dark:border-gray-700 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-[#2a93cb] dark:text-[#66c6e0]" />
                      <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                        Documents
                      </span>
                    </div>
                    <div className="bg-white dark:bg-[#1a1a1a] rounded-lg p-3 border border-gray-200 dark:border-gray-700 flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#2a93cb] dark:text-[#66c6e0]" />
                      <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                        Teams
                      </span>
                    </div>
                    <div className="bg-white dark:bg-[#1a1a1a] rounded-lg p-3 border border-gray-200 dark:border-gray-700 flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-[#2a93cb] dark:text-[#66c6e0]" />
                      <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                        Analytics
                      </span>
                    </div>
                  </div>

                  {/* Results Preview */}
                  <div className="bg-white dark:bg-[#1a1a1a] rounded-xl p-4 border-2 border-[#2a93cb]/20 dark:border-[#66c6e0]/30">
                    <div className="flex items-center gap-2 mb-3">
                      <Zap className="w-4 h-4 text-[#2a93cb] dark:text-[#66c6e0]" />
                      <span className="text-xs font-bold text-gray-900 dark:text-white">
                        Instant Results
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 bg-gradient-to-r from-[#2a93cb]/40 to-transparent rounded-full w-full"></div>
                      <div className="h-2 bg-gradient-to-r from-[#2a93cb]/40 to-transparent rounded-full w-4/5"></div>
                      <div className="h-2 bg-gradient-to-r from-[#2a93cb]/40 to-transparent rounded-full w-3/5"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20 dark:from-blue-950/10 dark:to-cyan-950/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Key Features
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Powerful capabilities designed for enterprise-scale search and
              discovery
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={idx}
                  className="group border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 hover:shadow-lg bg-white dark:bg-[#1a1a1a] relative overflow-hidden"
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-lg flex items-center justify-center mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                      <Icon className="w-6 h-6 text-[#2a93cb] dark:text-[#66c6e0] group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {feature.description}
                    </p>
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] rounded-b-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-14 bg-white dark:bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Proven Results
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Measurable impact on productivity and decision-making
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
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
                      {benefit.stat}
                    </div>
                    <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {benefit.label}
                    </p>
                  </div>

                  {/* Bottom Hover Line - Centered and Rounded */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[98%] h-1 overflow-hidden rounded-full">
                    <div className="h-full bg-gradient-to-r from-[#2a93cb] to-[#2a93cb] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20 dark:from-blue-950/10 dark:to-cyan-950/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Use Cases
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Transforming how organizations across industries search and
              discover information
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {useCases.map((useCase, idx) => (
              <Card
                key={idx}
                className="group border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 hover:shadow-lg bg-white dark:bg-[#1a1a1a]"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <CheckCircle2 className="w-6 h-6 text-[#2a93cb] dark:text-[#66c6e0] flex-shrink-0 mt-0.5" />
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      {useCase.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 ml-9">
                    {useCase.description}
                  </p>
                </CardContent>
              </Card>
            ))}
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
            Ready to Transform Your Search Experience?
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Discover how GyanSarathi can unlock hidden insights across your
            organization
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
