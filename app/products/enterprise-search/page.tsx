"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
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
    { stat: "70%", label: "Reduction in search time" },
    { stat: "85%", label: "Improvement in decision speed" },
    { stat: "90%", label: "User satisfaction rate" },
    { stat: "3X", label: "Faster information discovery" },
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
              GyanSarathi - Enterprise Search
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight text-gray-900">
              From Data Deluge to{" "}
              <span className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] bg-clip-text text-transparent">
                Digital Deliverable
              </span>
            </h1>

            <p className="text-base sm:text-lg text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto">
              The agent that searches, synthesizes, and creates. Get the precise
              insight you need, instantly drafted and ready. Seamlessly search
              the deepest corners of your data.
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

      {/* Features Grid with Borders */}
      <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Key Features
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Powerful capabilities designed for enterprise-scale search and
              discovery
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => {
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

      {/* Benefits Section - Creative Representation */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Proven Results
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Measurable impact on productivity and decision-making
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="group relative">
                <div className="bg-white border-2 border-gray-200 hover:border-[#2a93cb] rounded-xl p-8 text-center transition-all duration-300 hover:shadow-lg h-full">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                    <Target className="w-8 h-8 md:w-10 md:h-10 text-[#2a93cb] group-hover:text-white transition-colors" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-[#2a93cb] mb-2">
                    {benefit.stat}
                  </div>
                  <p className="text-xs md:text-sm text-gray-600">
                    {benefit.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Use Cases
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Transforming how organizations across industries search and
              discover information
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {useCases.map((useCase, idx) => (
              <div
                key={idx}
                className="group relative bg-white border-2 border-gray-200 hover:border-[#2a93cb] rounded-xl p-6 transition-all duration-300 hover:shadow-lg"
              >
                <div className="flex items-start gap-3 mb-3">
                  <CheckCircle2 className="w-6 h-6 text-[#2a93cb] flex-shrink-0 mt-0.5" />
                  <h3 className="text-lg font-bold text-gray-900">
                    {useCase.title}
                  </h3>
                </div>
                <p className="text-sm text-gray-600 ml-9">
                  {useCase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14 bg-gradient-to-r from-[#2a93cb] to-[#66c6e0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
            Ready to Transform Your Search Experience?
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Discover how GyanSarathi can unlock hidden insights across your
            organization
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
