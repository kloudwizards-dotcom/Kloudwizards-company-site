"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ThemeToggle } from "@/components/theme-toggle";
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
  Cloud,
  Server,
  GitBranch,
  CheckCheck,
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
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a]">
      <Header />

      {/* Hero Section with Animation */}
      <section className="relative overflow-hidden bg-white dark:bg-[#0a0a0a] py-16 md:py-20">
        {/* Background overlay, add dark variant */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/40 via-white to-cyan-50/30 dark:from-blue-950/30 dark:via-[#0a0a0a] dark:to-cyan-950/10"></div>
        {/* Top right bubble, add dark */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-100/20 to-cyan-100/10 dark:from-blue-950/40 dark:to-cyan-950/20 rounded-full blur-3xl"></div>
        {/* Bottom left bubble, add dark */}
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-cyan-100/20 to-blue-100/10 dark:from-cyan-950/30 dark:to-blue-950/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 border border-[#66c6e0]/20 dark:border-[#66c6e0]/30 text-[#2a93cb] dark:text-[#66c6e0] px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
                <Sparkles className="w-4 h-4" />
                Enterprise Cloud Migration
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight text-gray-900 dark:text-white">
                Seamless{" "}
                <span className="bg-gradient-to-r from-[#2a93cb] via-[#1e7aa8] to-[#66c6e0] bg-clip-text text-transparent">
                  Cloud Migration
                </span>{" "}
                with Zero Disruption
              </h1>

              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-10 leading-relaxed max-w-2xl">
                Enterprise-grade cloud migration services for GCP, Azure, and
                AWS. Proven methodologies, expert guidance, and zero downtime
                guaranteed.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button className="bg-gradient-to-r from-[#2a93cb] to-[#1e7aa8] hover:from-[#2a93cb]/90 hover:to-[#1e7aa8]/90 text-white px-8 py-6 text-base font-semibold w-full sm:w-auto shadow-lg hover:shadow-xl transition-all">
                    Get Free Assessment
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Migration Flow Visualization - Light & Dark Mode Compatible */}
            <div className="hidden lg:flex justify-center items-center">
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-3xl blur-3xl"></div>

                <div className="relative bg-white dark:bg-gradient-to-br dark:from-gray-900/90 dark:to-gray-800/95 rounded-2xl p-7 border-2 border-gray-200 dark:border-gray-700/50 shadow-xl dark:shadow-none">
                  <div className="space-y-1">
                    {/* On-Premise */}
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-700 dark:to-slate-600 rounded-xl p-4 border border-[#2a93cb]/20 dark:border-[#66c6e0]/40 flex items-center gap-3 hover:shadow-md transition-all">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#2a93cb] to-[#66c6e0] rounded-lg flex items-center justify-center shadow-sm">
                        <Server className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-900 dark:text-white">
                          On-Premise
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-300">
                          Legacy systems
                        </div>
                      </div>
                    </div>

                    {/* Arrow Down */}
                    <div className="flex justify-center py-1">
                      <div className="flex flex-col items-center gap-1">
                        <ArrowRight className="w-5 h-5 text-[#2a93cb] dark:text-[#66c6e0] transform rotate-90" />
                        <span className="text-xs font-semibold text-[#2a93cb] dark:text-[#66c6e0]">
                          Migrate
                        </span>
                      </div>
                    </div>

                    {/* Assessment & Planning */}
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-700 dark:to-slate-600 rounded-xl p-4 border border-[#2a93cb]/20 dark:border-[#66c6e0]/40 flex items-center gap-3 hover:shadow-md transition-all">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#2a93cb] to-[#66c6e0] rounded-lg flex items-center justify-center shadow-sm">
                        <GitBranch className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-900 dark:text-white">
                          Assessment
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-300">
                          Analyze & plan
                        </div>
                      </div>
                    </div>

                    {/* Arrow Down */}
                    <div className="flex justify-center py-1">
                      <div className="flex flex-col items-center gap-1">
                        <ArrowRight className="w-5 h-5 text-[#2a93cb] dark:text-[#66c6e0] transform rotate-90" />
                        <span className="text-xs font-semibold text-[#2a93cb] dark:text-[#66c6e0]">
                          Execute
                        </span>
                      </div>
                    </div>

                    {/* Cloud Platform */}
                    <div className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] rounded-xl p-4 flex items-center gap-3 shadow-md hover:shadow-lg transition-all">
                      <Cloud className="w-8 h-8 text-white" />
                      <div>
                        <div className="text-sm font-bold text-white">
                          Cloud Ready
                        </div>
                        <div className="text-xs text-white/90">
                          GCP, Azure, AWS
                        </div>
                      </div>
                    </div>

                    {/* Arrow Down */}
                    <div className="flex justify-center py-1">
                      <div className="flex flex-col items-center gap-1">
                        <ArrowRight className="w-5 h-5 text-[#2a93cb] dark:text-[#66c6e0] transform rotate-90" />
                        <span className="text-xs font-semibold text-[#2a93cb] dark:text-[#66c6e0]">
                          Optimize
                        </span>
                      </div>
                    </div>

                    {/* Success */}
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/20 rounded-xl p-4 border border-green-200 dark:border-green-800/50 flex items-center gap-3 hover:shadow-md transition-all">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center shadow-sm">
                        <CheckCheck className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-green-900 dark:text-green-100">
                          Migration Complete
                        </div>
                        <div className="text-xs text-green-700 dark:text-green-300">
                          Zero downtime guaranteed
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-10 bg-gradient-to-br from-blue-50/50 to-cyan-50/30 dark:from-blue-950/10 dark:to-cyan-950/10 border-y-2 border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {statistics.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#2a93cb]/5 to-[#66c6e0]/5 dark:from-[#2a93cb]/10 dark:to-[#66c6e0]/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative text-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all duration-300 border-2 border-[#2a93cb]/20">
                      <Icon className="w-8 h-8 md:w-10 md:h-10 text-[#2a93cb] dark:text-[#66c6e0]" />
                    </div>
                    <div className="text-4xl md:text-5xl font-bold text-[#2a93cb] dark:text-[#66c6e0] mb-2">
                      {stat.stat}
                    </div>
                    <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 font-medium">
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
      <section className="py-16 bg-white dark:bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Migration Challenges We Solve
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Comprehensive solutions for every cloud migration challenge
            </p>
          </div>

          <div className="space-y-4">
            {challenges.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Card
                  key={idx}
                  className="border-2 border-gray-300 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 bg-white dark:bg-[#1a1a1a] hover:shadow-lg hover:shadow-blue-100/50 dark:hover:shadow-blue-950/50"
                >
                  <CardContent className="p-6 md:p-8">
                    <div className="grid md:grid-cols-5 gap-6 items-center">
                      <div className="flex items-center gap-4 md:col-span-1">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-xl flex items-center justify-center flex-shrink-0 border-2 border-[#2a93cb]/20">
                          <Icon className="w-6 h-6 text-[#2a93cb] dark:text-[#66c6e0]" />
                        </div>
                      </div>
                      <div className="md:col-span-1">
                        <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
                          Challenge
                        </div>
                        <div className="text-base font-bold text-gray-900 dark:text-white">
                          {item.challenge}
                        </div>
                      </div>
                      <div className="md:col-span-2">
                        <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
                          Our Solution
                        </div>
                        <div className="text-base text-gray-700 dark:text-gray-300 font-medium">
                          {item.solution}
                        </div>
                      </div>
                      <div className="md:col-span-1">
                        <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">
                          Result
                        </div>
                        <div className="text-base font-bold text-[#2a93cb] dark:text-[#66c6e0]">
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
      <section className="py-16 bg-gradient-to-br from-blue-50/50 to-cyan-50/30 dark:from-blue-950/10 dark:to-cyan-950/10 border-y-2 border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Our 4-Phase Approach
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Proven methodology for successful cloud migration
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {phases.map((phase, idx) => (
              <Card
                key={idx}
                className="border-2 border-gray-300 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 bg-white dark:bg-[#1a1a1a] hover:shadow-lg hover:shadow-blue-100/50 dark:hover:shadow-blue-950/50 relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#2a93cb] to-[#66c6e0] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <CardContent className="p-6 md:p-7">
                  <div className="text-6xl font-bold text-[#2a93cb]/15 dark:text-[#66c6e0]/15 mb-3 group-hover:text-[#2a93cb]/25 dark:group-hover:text-[#66c6e0]/25 transition-colors">
                    {phase.number}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                    {phase.title}
                  </h3>
                  <div className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-5">
                    {phase.duration}
                  </div>
                  <ul className="space-y-3 mb-6">
                    {phase.features.map((feature, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#2a93cb] dark:text-[#66c6e0] flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-5 border-t-2 border-gray-200 dark:border-gray-700">
                    <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
                      Deliverable
                    </div>
                    <div className="text-sm font-bold text-[#2a93cb] dark:text-[#66c6e0]">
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
      <section className="py-16 bg-gradient-to-r from-[#2a93cb] via-[#1e7aa8] to-[#66c6e0] dark:from-[#1a5f7d] dark:via-[#1e7aa8] dark:to-[#3a8fa3] relative overflow-hidden">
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
