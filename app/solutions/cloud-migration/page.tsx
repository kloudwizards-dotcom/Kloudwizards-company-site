"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  Zap,
  Shield,
  TrendingUp,
  CheckCircle2,
  Sparkles,
  DollarSign,
  Lock,
  Database,
  Cpu,
  AlertCircle,
} from "lucide-react";

export default function CloudMigrationPage() {
  const statistics = [
    { icon: DollarSign, stat: "54%", label: "Cost reduction vs on-premise" },
    { icon: Zap, stat: "3X", label: "Faster deployment cycles" },
    { icon: Lock, stat: "99.95%", label: "Uptime guarantee" },
    { icon: TrendingUp, stat: "80+", label: "Successful migrations" },
  ];

  const challenges = [
    {
      icon: AlertCircle,
      challenge: "Legacy system compatibility",
      solution: "Re-architecture + containerization",
      result: "Zero functionality loss",
    },
    {
      icon: Database,
      challenge: "Data migration at scale",
      solution: "Automated transfer with validation",
      result: "<2 hours downtime",
    },
    {
      icon: DollarSign,
      challenge: "Cost unpredictability",
      solution: "Real-time cost modeling",
      result: "30% under budget",
    },
    {
      icon: Shield,
      challenge: "Security compliance",
      solution: "Built-in governance frameworks",
      result: "100% audit compliance",
    },
    {
      icon: Cpu,
      challenge: "Skills gap",
      solution: "24/7 support + training",
      result: "90% team adoption in 30 days",
    },
  ];

  const phases = [
    {
      number: "01",
      title: "Assessment",
      duration: "Week 1-2",
      features: [
        "Automated discovery tools",
        "Dependency mapping",
        "TCO analysis",
      ],
      deliverable: "Migration roadmap",
    },
    {
      number: "02",
      title: "Planning",
      duration: "Week 3-4",
      features: [
        "Architecture design",
        "Security framework",
        "Cost optimization strategy",
      ],
      deliverable: "Technical blueprint",
    },
    {
      number: "03",
      title: "Migration",
      duration: "Week 5-12",
      features: [
        "Phased workload migration",
        "Blue-green deployment",
        "Real-time validation",
      ],
      deliverable: "Live cloud environment",
    },
    {
      number: "04",
      title: "Optimization",
      duration: "Ongoing",
      features: ["Performance tuning", "Cost monitoring", "Team training"],
      deliverable: "Optimized operations",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white py-16 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/40 via-white to-cyan-50/30"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-100/20 to-cyan-100/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-cyan-100/20 to-blue-100/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2a93cb]/10 to-[#66c6e0]/10 border-2 border-[#66c6e0]/30 text-[#2a93cb] px-4 py-2 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm">
              <Sparkles className="w-4 h-4" />
              Enterprise Cloud Migration
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight text-gray-900">
              Seamless{" "}
              <span className="bg-gradient-to-r from-[#2a93cb] via-[#1e7aa8] to-[#66c6e0] bg-clip-text text-transparent">
                Cloud Migration
              </span>{" "}
              with Zero Disruption
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
              Enterprise-grade cloud migration services for GCP, Azure, and AWS.
              Proven methodologies, expert guidance, and zero downtime
              guaranteed.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button className="bg-gradient-to-r from-[#2a93cb] to-[#1e7aa8] hover:from-[#2a93cb]/90 hover:to-[#1e7aa8]/90 text-white px-8 py-6 text-base font-semibold w-full sm:w-auto shadow-lg hover:shadow-xl transition-all">
                  Get Free Assessment
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50/50 to-cyan-50/30 border-y-2 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {statistics.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#2a93cb]/5 to-[#66c6e0]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative text-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-[#2a93cb]/20 group-hover:to-[#66c6e0]/20 transition-all duration-300 border-2 border-[#2a93cb]/20">
                      <Icon className="w-8 h-8 md:w-10 md:h-10 text-[#2a93cb]" />
                    </div>
                    <div className="text-4xl md:text-5xl font-bold text-[#2a93cb] mb-2">
                      {stat.stat}
                    </div>
                    <p className="text-sm md:text-base text-gray-600 font-medium">
                      {stat.label}
                    </p>
                  </div>
                </div>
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
              Migration Challenges We Solve
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive solutions for every cloud migration challenge
            </p>
          </div>

          <div className="space-y-4">
            {challenges.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Card
                  key={idx}
                  className="border-2 border-gray-300 hover:border-[#2a93cb] transition-all duration-300 bg-white hover:shadow-lg hover:shadow-blue-100/50"
                >
                  <CardContent className="p-6 md:p-8">
                    <div className="grid md:grid-cols-5 gap-6 items-center">
                      <div className="flex items-center gap-4 md:col-span-1">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 rounded-xl flex items-center justify-center flex-shrink-0 border-2 border-[#2a93cb]/20">
                          <Icon className="w-6 h-6 text-[#2a93cb]" />
                        </div>
                      </div>
                      <div className="md:col-span-1">
                        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                          Challenge
                        </div>
                        <div className="text-base font-bold text-gray-900">
                          {item.challenge}
                        </div>
                      </div>
                      <div className="md:col-span-2">
                        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                          Our Solution
                        </div>
                        <div className="text-base text-gray-700 font-medium">
                          {item.solution}
                        </div>
                      </div>
                      <div className="md:col-span-1">
                        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                          Result
                        </div>
                        <div className="text-base font-bold text-[#2a93cb]">
                          {item.result}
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

      {/* 4-Phase Approach Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50/50 to-cyan-50/30 border-y-2 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our 4-Phase Approach
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Proven methodology for successful cloud migration
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {phases.map((phase, idx) => (
              <Card
                key={idx}
                className="border-2 border-gray-300 hover:border-[#2a93cb] transition-all duration-300 bg-white hover:shadow-lg hover:shadow-blue-100/50 relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#2a93cb] to-[#66c6e0] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <CardContent className="p-6 md:p-7">
                  <div className="text-6xl font-bold text-[#2a93cb]/15 mb-3 group-hover:text-[#2a93cb]/25 transition-colors">
                    {phase.number}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {phase.title}
                  </h3>
                  <div className="text-sm text-gray-500 font-medium mb-5">
                    {phase.duration}
                  </div>

                  <ul className="space-y-3 mb-6">
                    {phase.features.map((feature, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-3 text-sm text-gray-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#2a93cb] flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-5 border-t-2 border-gray-200">
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                      Deliverable
                    </div>
                    <div className="text-sm font-bold text-[#2a93cb]">
                      {phase.deliverable}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#2a93cb] via-[#1e7aa8] to-[#66c6e0] relative overflow-hidden">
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
            Ready to Start Your Cloud Migration?
          </h2>
          <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto">
            Get a comprehensive migration assessment and roadmap from our cloud
            experts
          </p>

          <Link href="/contact">
            <Button className="bg-white text-[#2a93cb] hover:bg-gray-100 px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all">
              Get Free Assessment
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
