"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  Brain,
  Eye,
  CheckCircle,
  Cpu,
  Zap,
  ShieldCheck,
  BarChart3,
  Layers,
  LineChart,
  AlertTriangle,
  FileCheck,
} from "lucide-react";

export default function AIDataPage() {
  const benefits = [
    {
      icon: CheckCircle,
      title: "Zero Process Deviations",
      description: "Eliminate skipped steps and assembly errors through real-time vision AI monitoring.",
    },
    {
      icon: BarChart3,
      title: "End-to-End Traceability",
      description: "Every operator action is digitally logged for audits and compliance checks.",
    },
    {
      icon: Brain,
      title: "Smarter Insights",
      description: "Identify training needs and process inefficiencies with data analytics.",
    },
    {
      icon: ShieldCheck,
      title: "Enhanced Safety",
      description: "Detect PPE violations and unsafe handling practices instantly.",
    },
    {
      icon: Zap,
      title: "Cost Efficiency",
      description: "Reduce rework, downtime, and scrap with automated monitoring.",
    },
    {
      icon: Layers,
      title: "Scalable & Flexible",
      description: "Works across multiple lines, products, and plants effortlessly.",
    },
  ];

  const steps = [
    "Define SOPs – Upload existing SOP videos or documentation.",
    "Train the Model – AI learns correct motion patterns and sequences.",
    "Install Cameras – Non-intrusive visual sensors on key stations.",
    "Monitor in Real Time – Compare live actions against SOP.",
    "Alert & Report – Get instant notifications and detailed dashboards.",
  ];

  const solutionFeatures = [
    {
      icon: Eye,
      title: "Detect",
      description: "Real-time vision AI identifies deviations from standard procedures",
    },
    {
      icon: AlertTriangle,
      title: "Alert",
      description: "Instant notifications to supervisors when violations occur",
    },
    {
      icon: FileCheck,
      title: "Comply",
      description: "Ensure 100% adherence to safety and quality standards",
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a]">
      <Header />

      {/* HERO SECTION */}
      <section className="relative py-20 overflow-hidden bg-white dark:bg-[#0a0a0a]">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white to-cyan-50/30 dark:from-gray-900/50 dark:via-[#0a0a0a] dark:to-blue-950/20"></div>
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #2a93cb 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          ></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 border border-[#66c6e0]/20 dark:border-[#66c6e0]/30 text-[#2a93cb] dark:text-[#66c6e0] px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Brain className="w-4 h-4" />
            AI-Powered Manufacturing Intelligence
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight text-gray-900 dark:text-white">
            AI-Powered SOP Monitoring for{" "}
            <span className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] bg-clip-text text-transparent">
              Zero-Error Manufacturing
            </span>
          </h1>

          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-3xl mx-auto leading-relaxed">
            Ensure process compliance, improve quality, and reduce downtime through real-time computer vision monitoring.
            <br />
            Trusted by leading manufacturers like{" "}
            <strong className="text-gray-900 dark:text-white">Automotive OEM</strong>.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact">
              <Button className="bg-[#2a93cb] hover:bg-[#2a93cb]/90 dark:bg-[#66c6e0] dark:hover:bg-[#66c6e0]/90 text-white dark:text-gray-900 px-8 py-6 text-base font-semibold">
                Book a Demo
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Button
              variant="outline"
              className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 bg-transparent dark:bg-transparent px-8 py-6 text-base font-semibold"
            >
              Explore How It Works
            </Button>
          </div>
        </div>
      </section>

      {/* CHALLENGE */}
      <section className="py-20 bg-gradient-to-br from-blue-50/30 to-cyan-50/20 dark:from-blue-950/10 dark:to-cyan-950/5 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-10 text-gray-900 dark:text-white">
            Why Manual SOP Monitoring Falls Short
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-center max-w-3xl mx-auto text-lg leading-relaxed">
            Even in advanced manufacturing environments, human oversight can lead to missed steps, incorrect sequences,
            or safety non-compliance. Manual monitoring is time-consuming and inconsistent, making it hard to ensure every
            operator follows the SOP perfectly. The result: rework, production losses, and compromised product quality.
            <br />
            <br />
            <span className="text-gray-900 dark:text-white font-semibold">Kloudwizard&apos;s AI-driven SOP Monitoring</span> changes this — bringing real-time intelligence to your assembly lines.
          </p>
        </div>
      </section>

      {/* OUR SOLUTION - Matching your image */}
      <section className="py-20 bg-[#0f1729] dark:bg-[#0f1729] border-y border-gray-800 dark:border-gray-900">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">
            Kloudwizard&apos;s Computer Vision SOP Monitoring
          </h2>
          <p className="text-gray-300 dark:text-gray-400 mb-14 max-w-3xl mx-auto leading-relaxed">
            Our solution uses AI-powered cameras and machine-learning models to observe operator actions, part placements,
            and assembly sequences in real time — automatically detecting deviations and alerting supervisors instantly.
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {solutionFeatures.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={idx}
                  className="bg-[#1a2332] dark:bg-[#1a2332] border-[#2a3650] dark:border-[#2a3650] hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 hover:shadow-lg hover:shadow-[#2a93cb]/20 dark:hover:shadow-[#66c6e0]/20"
                >
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#2a93cb]/20 to-[#66c6e0]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-[#5daddb]" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CASE STUDY */}
      <section className="py-20 bg-white dark:bg-[#0a0a0a] border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">
            Real Results from Automotive OEM Assembly Line
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed">
            Kloudwizard implemented Computer Vision-based SOP Monitoring at Automotive OEM, continuously tracking operator
            movements and assembly steps to ensure full SOP compliance.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-[#1a2332] dark:to-[#1a2f3d] border-2 border-gray-200 dark:border-[#2a3650] text-center hover:shadow-lg transition-all">
              <CardContent className="p-8">
                <div className="text-5xl font-bold bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] bg-clip-text text-transparent mb-2">
                  98%
                </div>
                <p className="text-gray-700 dark:text-gray-300 font-medium">Reduction in SOP Violations</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-[#1a2332] dark:to-[#1a2f3d] border-2 border-gray-200 dark:border-[#2a3650] text-center hover:shadow-lg transition-all">
              <CardContent className="p-8">
                <div className="text-5xl font-bold bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] bg-clip-text text-transparent mb-2">
                  30%
                </div>
                <p className="text-gray-700 dark:text-gray-300 font-medium">Faster Root-Cause Analysis</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-[#1a2332] dark:to-[#1a2f3d] border-2 border-gray-200 dark:border-[#2a3650] text-center hover:shadow-lg transition-all">
              <CardContent className="p-8">
                <div className="text-5xl font-bold bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] bg-clip-text text-transparent mb-2">
                  100%
                </div>
                <p className="text-gray-700 dark:text-gray-300 font-medium">Digital Audit Logs</p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-10 p-6 bg-gradient-to-r from-blue-50/50 to-cyan-50/50 dark:from-blue-950/20 dark:to-cyan-950/20 border-l-4 border-[#2a93cb] dark:border-[#66c6e0] rounded-r-lg max-w-3xl mx-auto">
            <p className="italic text-gray-700 dark:text-gray-300 leading-relaxed">
              &quot;Kloudwizard&apos;s AI solution brought complete visibility to our assembly line and helped us achieve consistent
              quality compliance.&quot;
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 font-medium">
              — Production Head, Automotive OEM
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 bg-gradient-to-br from-blue-50/30 to-cyan-50/20 dark:from-blue-950/10 dark:to-cyan-950/5 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-10 text-gray-900 dark:text-white">
            Simple, Scalable, Smart
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {steps.map((step, idx) => (
              <Card
                key={idx}
                className="bg-white dark:bg-[#1a1a1a] border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 hover:shadow-lg group"
              >
                <CardContent className="p-5 text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb] to-[#66c6e0] rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                    <span className="text-xl font-bold text-white">{idx + 1}</span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                    {step}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* KEY BENEFITS */}
      <section className="py-20 bg-white dark:bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-10 text-gray-900 dark:text-white">
            Transforming SOP Monitoring with Vision AI
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {benefits.map((b, idx) => {
              const Icon = b.icon;
              return (
                <Card
                  key={idx}
                  className="bg-white dark:bg-[#1a1a1a] border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 hover:shadow-lg group"
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                      <Icon className="w-7 h-7 text-[#2a93cb] dark:text-[#66c6e0] group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">
                      {b.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      {b.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: "32px 32px",
            }}
          ></div>
        </div>

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h2 className="text-4xl font-bold mb-4 text-white">
            Bring AI Intelligence to Your SOP Monitoring
          </h2>
          <p className="text-lg text-white/90 mb-8 leading-relaxed">
            Join industry leaders like Automotive OEM in transforming your manufacturing floor.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button className="bg-white text-[#2a93cb] hover:bg-gray-100 px-8 py-6 text-base font-semibold shadow-lg">
              Schedule a Demo
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-base font-semibold bg-transparent"
            >
              Contact Our Team
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
