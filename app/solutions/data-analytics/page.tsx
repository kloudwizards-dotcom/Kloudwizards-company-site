"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  Brain,
  Database,
  Sparkles,
  CheckCircle,
  Shield,
  Zap,
  TrendingUp,
  Eye,
  AlertTriangle,
  Users,
  HardHat,
  Camera,
  Package,
  Car,
  Activity,
  Cpu,
  Cloud,
  FileText,
  BarChart3,
  Layers,
  Search,
  ShoppingCart,
  MessageSquare,
  FileCheck,
} from "lucide-react";

export default function AIDataPage() {
  const dataLakeCapabilities = [
    {
      icon: Database,
      title: "Faster Analytics",
      description: "Process data faster using cutting-edge cloud Data Lake services",
    },
    {
      icon: Zap,
      title: "Increased Efficiency",
      description: "Save time and effort to procure infrastructure with autoscaling",
    },
    {
      icon: TrendingUp,
      title: "Up to 54% Cost Reduction",
      description: "Compared to on-premise deployment of Hadoop",
    },
    {
      icon: Layers,
      title: "Highly Scalable",
      description: "Autoscale compute on demand for resource-intensive workloads",
    },
  ];

  const genAIUseCases = [
    {
      category: "CREATE",
      icon: Sparkles,
      examples: [
        "Product descriptions from images",
        "Blog posts from content",
        "Release notes automation",
      ],
    },
    {
      category: "SUMMARIZE",
      icon: FileText,
      examples: [
        "Content/video summarization",
        "Intra-knowledge Q&A",
        "Code explanations",
      ],
    },
    {
      category: "DISCOVER",
      icon: Search,
      examples: [
        "Document search",
        "Exam questions from content",
        "Knowledge discovery",
      ],
    },
    {
      category: "AUTOMATE",
      icon: Cpu,
      examples: [
        "Contract information extraction",
        "Sentiment analysis",
        "Content translation",
      ],
    },
    {
      category: "CONVERSE",
      icon: MessageSquare,
      examples: ["Chat & Search", "Virtual Agent", "Multi-agent systems"],
    },
  ];

  const cognitiveAIUseCases = [
    {
      icon: Users,
      title: "Employee Productivity",
      description: "Seat occupancy, workstation activity, time-on-task trends",
    },
    {
      icon: HardHat,
      title: "PPE & Helmet Detection",
      description: "Real-time safety compliance with configurable alert rules",
    },
    {
      icon: FileCheck,
      title: "SOP Monitoring",
      description: "Pose-based task adherence; deviations flagged for audit",
    },
    {
      icon: Camera,
      title: "Visitor Tracking",
      description: "Invite-based face recognition; count & movement heatmaps",
    },
    {
      icon: AlertTriangle,
      title: "Anomaly Detection",
      description: "Detect unauthorized device usage in secure zones",
    },
    {
      icon: Car,
      title: "License Plate Recognition",
      description: "ANPR & parking, entry/exit events, slot analytics",
    },
  ];

  const caseStudyMetrics = [
    { value: "40%", label: "Reduction in manual inspection" },
    { value: "25%", label: "Boost in productivity" },
    { value: "100%", label: "Digital visibility into compliance" },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a]">


      <Header />

      {/* HERO SECTION */}
      <section className="relative py-20 overflow-hidden bg-white dark:bg-[#0a0a0a]">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white to-cyan-50/30 dark:from-blue-950/20 dark:via-[#0a0a0a] dark:to-cyan-950/10"></div>
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #2a93cb 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          ></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 border border-[#66c6e0]/20 dark:border-[#66c6e0]/30 text-[#2a93cb] dark:text-[#66c6e0] px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in-up">
                <Brain className="w-4 h-4" />
                AI & Data Analytics Solutions
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight text-gray-900 dark:text-white animate-fade-in-up card-delay-1">
                Transform Your Data with{" "}
                <span className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] bg-clip-text text-transparent">
                  AI-Powered Intelligence
                </span>
              </h1>

              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-3xl leading-relaxed animate-fade-in-up card-delay-2">
                From Data Lake Modernization to Generative AI and Cognitive Vision Models—unlock actionable insights and drive business outcomes.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up card-delay-3">
                <Link href="/contact">
                  <Button className="bg-[#2a93cb] hover:bg-[#2a93cb]/90 dark:bg-[#66c6e0] dark:hover:bg-[#66c6e0]/90 text-white dark:text-gray-900 px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all">
                    Get Started
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Animation */}
            <div className="hidden lg:flex justify-center items-center">
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-3xl blur-3xl"></div>

                <div className="relative bg-white dark:bg-gradient-to-br dark:from-gray-900/90 dark:to-gray-800/95 rounded-2xl p-8 border-2 border-gray-200 dark:border-gray-700/50 shadow-xl dark:shadow-none">
                  <div className="space-y-0">
                    {/* Step 1: Data Lake */}
                    <div className="animate-fade-in-up card-delay-1">
                      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-700 dark:to-slate-600 rounded-lg p-4 border border-blue-200 dark:border-blue-500/40 flex items-center gap-3 hover:shadow-md transition-all group">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                          <Database className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-gray-900 dark:text-white">Data Lake</div>
                          <div className="text-xs text-gray-600 dark:text-gray-300">Migrate & Modernize</div>
                        </div>
                      </div>
                    </div>

                    {/* Arrow 1 */}
                    <div className="animate-fade-in-up card-delay-2">
                      <div className="flex justify-center py-2">
                        <ArrowRight className="w-5 h-5 text-[#2a93cb] dark:text-[#66c6e0] transform -rotate-90" />
                      </div>
                    </div>

                    {/* Step 2: GenAI */}
                    <div className="animate-fade-in-up card-delay-3">
                      <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-slate-700 dark:to-slate-600 rounded-lg p-4 border border-purple-200 dark:border-purple-500/40 flex items-center gap-3 hover:shadow-md transition-all group">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                          <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-gray-900 dark:text-white">Generative AI</div>
                          <div className="text-xs text-gray-600 dark:text-gray-300">Build Solutions</div>
                        </div>
                      </div>
                    </div>

                    {/* Arrow 2 */}
                    <div className="animate-fade-in-up card-delay-4">
                      <div className="flex justify-center py-2">
                        <ArrowRight className="w-5 h-5 text-[#2a93cb] dark:text-[#66c6e0] transform -rotate-90" />
                      </div>
                    </div>

                    {/* Step 3: Vision AI */}
                    <div className="animate-fade-in-up card-delay-5">
                      <div className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-slate-700 dark:to-slate-600 rounded-lg p-4 border border-orange-200 dark:border-orange-500/40 flex items-center gap-3 hover:shadow-md transition-all group">
                        <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                          <Eye className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-gray-900 dark:text-white">Vision AI</div>
                          <div className="text-xs text-gray-600 dark:text-gray-300">Real-time Analytics</div>
                        </div>
                      </div>
                    </div>

                    {/* Arrow 3 */}
                    <div className="animate-fade-in-up card-delay-6">
                      <div className="flex justify-center py-2">
                        <ArrowRight className="w-5 h-5 text-[#2a93cb] dark:text-[#66c6e0] transform -rotate-90" />
                      </div>
                    </div>

                    {/* Step 4: Insights */}
                    <div className="animate-fade-in-up" style={{ animationDelay: "0.7s" }}>
                      <div className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] rounded-lg p-4 flex items-center gap-3 shadow-lg hover:shadow-xl transition-all group">
                        <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                          <BarChart3 className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">Actionable Insights</div>
                          <div className="text-xs text-white/90">Drive Outcomes</div>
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


      {/* 1. DATA LAKE MODERNIZATION */}
      <section className="py-20 bg-gradient-to-br from-blue-50/30 to-cyan-50/20 dark:from-blue-950/10 dark:to-cyan-950/5 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 border border-[#66c6e0]/20 dark:border-[#66c6e0]/30 text-[#2a93cb] dark:text-[#66c6e0] px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in-up">
              <Database className="w-4 h-4" />
              Data Lake Modernization
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white animate-fade-in-up card-delay-1">
              Migrate & Modernize Your Data Lake on Cloud
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8 animate-fade-in-up card-delay-2">
              Partner with our cloud experts to migrate and modernize your Data Lake—scalable, robust, secure, and fast. Build resource-intensive analytics workloads with autoscaling compute on demand.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {dataLakeCapabilities.map((capability, idx) => {
              const Icon = capability.icon;
              return (
                <div key={idx} className={`animate-scale-in card-delay-${idx + 1}`}>
                  <Card className="bg-white dark:bg-[#1a1a1a] border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 hover:shadow-lg group h-full">
                    <CardContent className="p-6 text-center">
                      <div className="w-14 h-14 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                        <Icon className="w-7 h-7 text-[#2a93cb] dark:text-[#66c6e0] group-hover:text-white transition-colors" />
                      </div>
                      <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">
                        {capability.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {capability.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>

          <div className="bg-white dark:bg-[#1a1a1a] rounded-xl p-8 border-2 border-gray-200 dark:border-gray-700 animate-fade-in-up">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Our Professional Services Process
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  num: "1",
                  title: "Assessment & Design",
                  desc: "Comprehensive analysis of existing data lake; design cloud architecture and cost model",
                },
                {
                  num: "2",
                  title: "Migration & Modernization",
                  desc: "Migrate storage and data processing to cloud-native technologies iteratively",
                },
                {
                  num: "3",
                  title: "Automation & Enablement",
                  desc: "Automation to accelerate efforts; knowledge transfer and best practices",
                },
              ].map((step, idx) => (
                <div key={idx} className={`text-center animate-fade-in-up card-delay-${idx + 1}`}>
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb] to-[#66c6e0] rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <span className="text-xl font-bold text-white">{step.num}</span>
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                    {step.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. GENAI SOLUTIONS */}
      <section className="py-20 bg-white dark:bg-[#0a0a0a] border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 border border-[#66c6e0]/20 dark:border-[#66c6e0]/30 text-[#2a93cb] dark:text-[#66c6e0] px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in-up">
              <Sparkles className="w-4 h-4" />
              Generative AI Solutions
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white animate-fade-in-up card-delay-1">
              Accelerate with Generative AI
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto animate-fade-in-up card-delay-2">
              Build GenAI Agentic Solutions—from content creation and summarization to discovery, automation, and conversational AI.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {genAIUseCases.map((useCase, idx) => {
              const Icon = useCase.icon;
              return (
                <div key={idx} className={`animate-scale-in card-delay-${(idx % 6) + 1}`}>
                  <Card className="bg-white dark:bg-[#1a1a1a] border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 hover:shadow-lg h-full">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-xl flex items-center justify-center">
                          <Icon className="w-6 h-6 text-[#2a93cb] dark:text-[#66c6e0]" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                          {useCase.category}
                        </h3>
                      </div>
                      <ul className="space-y-2">
                        {useCase.examples.map((example, eIdx) => (
                          <li
                            key={eIdx}
                            className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
                          >
                            <CheckCircle className="w-4 h-4 text-[#2a93cb] dark:text-[#66c6e0] flex-shrink-0 mt-0.5" />
                            <span>{example}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-[#1a2332] dark:to-[#1a2f3d] rounded-xl p-8 border-2 border-gray-200 dark:border-gray-700 animate-fade-in-up">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
              Our GenAI Development Approach
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-center mb-6 max-w-2xl mx-auto">
              Partner with our cloud experts to design, iterate, and build working GenAI solutions using the best cloud offerings—ensuring governance, factuality, and ease of management.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "1. Kickoff & Understanding",
                  desc: "Gain comprehensive understanding of use case, data readiness, prerequisites",
                },
                {
                  title: "2. GenAI Development",
                  desc: "Design and iterate a working GenAI solution with the best cloud tools",
                },
                {
                  title: "3. Knowledge Transfer",
                  desc: "Complete knowledge transfer with lessons learned and best practices",
                },
              ].map((item, idx) => (
                <div key={idx} className={`text-center animate-fade-in-up card-delay-${idx + 1}`}>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. COGNITIVE AI MODELS */}
      <section className="py-20 bg-gradient-to-br from-blue-50/30 to-cyan-50/20 dark:from-blue-950/10 dark:to-cyan-950/5 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 border border-[#66c6e0]/20 dark:border-[#66c6e0]/30 text-[#2a93cb] dark:text-[#66c6e0] px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in-up">
              <Eye className="w-4 h-4" />
              Cognitive AI Solutions
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white animate-fade-in-up card-delay-1">
              Real-time Camera Analytics & Object Detection
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto animate-fade-in-up card-delay-2">
              Real-time camera analytics on the edge, predictive alerts in the cloud, and auto-generated reports your teams can act on.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {cognitiveAIUseCases.map((useCase, idx) => {
              const Icon = useCase.icon;
              return (
                <div key={idx} className={`animate-scale-in card-delay-${(idx % 6) + 1}`}>
                  <Card className="bg-white dark:bg-[#1a1a1a] border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 hover:shadow-lg group h-full">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                          <Icon className="w-6 h-6 text-[#2a93cb] dark:text-[#66c6e0] group-hover:text-white transition-colors" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">
                            {useCase.title}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-400 text-sm">
                            {useCase.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>

          <div className="bg-white dark:bg-[#1a1a1a] rounded-xl p-8 border-2 border-gray-200 dark:border-gray-700 mb-12 animate-fade-in-up">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Why Choose Our Cognitive AI Solution
            </h3>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              {[
                {
                  icon: Shield,
                  title: "Generative Reports",
                  desc: "Actionable insights dashboard with summaries of productivity & safety deviations",
                },
                {
                  icon: Activity,
                  title: "Predictive Analytics",
                  desc: "Anticipate deviations and risk hotspots before they occur",
                },
                {
                  icon: Shield,
                  title: "Privacy-First Design",
                  desc: "On-device anonymization & selective redaction ensure compliance and security",
                },
              ].map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div key={idx} className={`animate-fade-in-up card-delay-${idx + 1}`}>
                    <IconComp className="w-12 h-12 text-[#2a93cb] dark:text-[#66c6e0] mx-auto mb-4" />
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-[#1a2332] dark:to-[#1a2f3d] rounded-xl p-8 border-2 border-gray-200 dark:border-gray-700 animate-fade-in-up">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Edge–Cloud Hybrid Architecture
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-center mb-6">
              Run detections on-site for ultra-low latency and sync events securely with the cloud for long-term analytics and model improvements.
            </p>
            <pre className="bg-gray-100 dark:bg-gray-800 rounded text-xs py-4 px-4 mb-4 border border-gray-200 dark:border-gray-700 font-mono overflow-x-auto">
              {`┌─────────────── Plant / Site ───────────────┐            ┌────────────── Cloud ──────────────┐
│ Cameras → Edge Gateway (Jetson/OpenVINO)   │            │ Event Store / Data Lake            │
│  • YOLOv11 / Pose models (TensorRT)        │   Secure   │  • Dashboards & Gen Reports        │
│  • Privacy filters (blur, masks)           │─ sync ───▶ │  • Predictive Analytics            │
│  • Local alerts & webhooks                 │            │  • Model Registry & Retraining     │
└────────────────────────────────────────────┘            └────────────────────────────────────┘`}
            </pre>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600 dark:text-gray-400">
              {["Offline-first", "Encrypted Sync", "API Hooks", "MLOps-ready"].map((tag, idx) => (
                <span
                  key={idx}
                  className={`bg-white dark:bg-gray-800 px-4 py-2 rounded-full border border-gray-200 dark:border-gray-700 animate-fade-in-up card-delay-${idx + 1
                    }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CASE STUDY */}
      <section className="py-20 bg-white dark:bg-[#0a0a0a] border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white animate-fade-in-up">
              Cognitive AI Case Study
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto animate-fade-in-up card-delay-1">
              KloudWizard deployed Cognitive AI models across 25 camera endpoints to monitor SOP compliance, PPE adherence, and operator efficiency in an industrial plant.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {caseStudyMetrics.map((metric, idx) => (
              <div key={idx} className={`animate-scale-in card-delay-${idx + 1}`}>
                <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-[#1a2332] dark:to-[#1a2f3d] border-2 border-gray-200 dark:border-[#2a3650] text-center hover:shadow-lg transition-all">
                  <CardContent className="p-8">
                    <div className="text-5xl font-bold bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] bg-clip-text text-transparent mb-2">
                      {metric.value}
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 font-medium">
                      {metric.label}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-blue-50/50 to-cyan-50/50 dark:from-blue-950/20 dark:to-cyan-950/20 border-l-4 border-[#2a93cb] dark:border-[#66c6e0] rounded-r-lg p-6 max-w-3xl mx-auto animate-fade-in-up">
            <p className="italic text-gray-700 dark:text-gray-300 leading-relaxed mb-2">
              &quot;KloudWizard&apos;s Cognitive AI solution brought complete visibility to our plant operations and helped us achieve consistent compliance and safety standards.&quot;
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
              — Operations Manager, Industrial Plant
            </p>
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
          <h2 className="text-4xl font-bold mb-4 text-white animate-fade-in-up">
            Bring AI Intelligence to Your Operations
          </h2>
          <p className="text-lg text-white/90 mb-8 leading-relaxed animate-fade-in-up card-delay-1">
            Partner with KloudWizard to transform your data, analytics, and operations with AI.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up card-delay-2">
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
