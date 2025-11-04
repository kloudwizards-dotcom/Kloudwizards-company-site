"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  Smartphone,
  Zap,
  Shield,
  Users,
  CheckCircle2,
  Sparkles,
  Cloud,
  BarChart3,
  Layers,
  Code2,
  Briefcase,
  Rocket,
  GitBranch,
  Settings,
  HeadsetIcon,
  TrendingUp,
  Lock,
  Gauge,
} from "lucide-react";

export default function MobileAppPage() {
  const features = [
    {
      icon: Smartphone,
      title: "Cross-Platform Development",
      description:
        "Build once, deploy everywhere with native performance on iOS and Android",
    },
    {
      icon: Zap,
      title: "Lightning Fast Performance",
      description:
        "Optimized for speed with minimal latency and instant load times",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description:
        "Bank-grade encryption and compliance with industry standards",
    },
  ];

  const processSteps = [
    {
      icon: Briefcase,
      title: "Discovery & Planning",
      description: "Understand your business needs and define requirements",
      details: ["Market analysis", "User research", "Roadmap creation"],
    },
    {
      icon: Layers,
      title: "Architecture Design",
      description: "Enterprise-grade architecture with scalability in mind",
      details: ["Microservices design", "Cloud infrastructure", "Data modeling"],
    },
    {
      icon: Code2,
      title: "Development",
      description: "Agile & Scrum-based development with continuous integration",
      details: ["Sprint cycles", "Code reviews", "CI/CD pipeline"],
    },
    {
      icon: Gauge,
      title: "QA & Testing",
      description: "Comprehensive testing ensuring 99.9% uptime reliability",
      details: ["Unit testing", "Integration testing", "Performance testing"],
    },
    {
      icon: Rocket,
      title: "Deployment",
      description: "Zero-downtime deployment to production environments",
      details: ["Blue-green deployment", "A/B testing", "Release management"],
    },
    {
      icon: HeadsetIcon,
      title: "Support & Maintenance",
      description: "24/7 support with continuous improvements and updates",
      details: ["Bug fixes", "Feature updates", "Performance optimization"],
    },
  ];

  const deliverables = [
    { icon: Smartphone, title: "iOS App", desc: "Native Swift development" },
    { icon: Smartphone, title: "Android App", desc: "Native Kotlin development" },
    { icon: Cloud, title: "Backend API", desc: "Scalable microservices" },
    { icon: BarChart3, title: "Analytics Dashboard", desc: "Real-time insights" },
    { icon: Shield, title: "Security Framework", desc: "Enterprise compliance" },
    { icon: HeadsetIcon, title: "24/7 Support", desc: "Dedicated team" },
  ];

  const capabilities = [
    {
      number: "01",
      title: "Native Performance",
      items: [
        "Swift/Kotlin development",
        "Optimized memory management",
        "60 FPS animations",
      ],
    },
    {
      number: "02",
      title: "Cloud Connectivity",
      items: [
        "Real-time data sync",
        "Offline-first architecture",
        "Push notifications",
      ],
    },
    {
      number: "03",
      title: "Security & Compliance",
      items: [
        "End-to-end encryption",
        "Biometric authentication",
        "GDPR compliant",
      ],
    },
    {
      number: "04",
      title: "Scalability",
      items: [
        "Auto-scaling backend",
        "Multi-region deployment",
        "Load balancing",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a]">
      <Header />

      {/* Hero Section with Animation */}
      <section className="relative overflow-hidden bg-white dark:bg-[#0a0a0a] py-16 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50/40 via-white to-pink-50/30 dark:from-purple-950/20 dark:via-[#0a0a0a] dark:to-pink-950/10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-100/20 to-pink-100/10 dark:from-purple-950/40 dark:to-pink-950/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-pink-100/20 to-purple-100/10 dark:from-pink-950/30 dark:to-purple-950/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 dark:from-purple-500/20 dark:to-pink-500/20 border-2 border-purple-500/30 dark:border-purple-500/40 text-purple-600 dark:text-purple-400 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Sparkles className="w-4 h-4" />
                Enterprise Mobile Solutions
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight text-gray-900 dark:text-white">
                Enterprise{" "}
                <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                  Mobile Apps
                </span>{" "}
                That Scale
              </h1>

              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-10 leading-relaxed">
                Full-fledged enterprise mobile applications with production-ready infrastructure, agile development, cloud scalability, and dedicated support.
              </p>

              <Link href="/contact">
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-600/90 hover:to-pink-600/90 text-white px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all">
                  Start Your Project
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>

            <div className="hidden lg:flex justify-center items-center">
              <style>{`
    @keyframes slideInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    @keyframes flowDown {
      0% {
        transform: scaleY(0);
        opacity: 0;
      }
      100% {
        transform: scaleY(1);
        opacity: 1;
      }
    }
    
    .flow-phase {
      animation: slideInUp 0.6s ease-out forwards;
    }
    .flow-phase:nth-child(1) { animation-delay: 0s; }
    .flow-phase:nth-child(3) { animation-delay: 0.15s; }
    .flow-phase:nth-child(5) { animation-delay: 0.3s; }
    .flow-phase:nth-child(7) { animation-delay: 0.45s; }
    .flow-phase:nth-child(9) { animation-delay: 0.6s; }
    
    .flow-arrow {
      animation: flowDown 0.4s ease-out forwards;
      transform-origin: top;
    }
    .flow-arrow:nth-child(2) { animation-delay: 0.1s; }
    .flow-arrow:nth-child(4) { animation-delay: 0.25s; }
    .flow-arrow:nth-child(6) { animation-delay: 0.4s; }
    .flow-arrow:nth-child(8) { animation-delay: 0.55s; }
  `}</style>

              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 dark:from-purple-500/20 dark:to-pink-500/20 rounded-3xl blur-3xl"></div>

                <div className="relative bg-white dark:bg-gradient-to-br dark:from-gray-900/90 dark:to-gray-800/95 rounded-2xl p-8 border-2 border-gray-200 dark:border-gray-700/50 shadow-xl dark:shadow-none">
                  <div className="space-y-0">
                    {/* Design Phase */}
                    <div className="flow-phase">
                      <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-slate-700 dark:to-slate-600 rounded-xl p-4 border border-purple-200 dark:border-purple-500/40 flex items-center gap-3 hover:shadow-md transition-all group">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                          <Layers className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-gray-900 dark:text-white">Design & Planning</div>
                          <div className="text-xs text-gray-600 dark:text-gray-300">UI/UX & architecture</div>
                        </div>
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="flow-arrow">
                      <div className="flex justify-center py-2">
                        <div className="flex flex-col items-center gap-1">
                          <ArrowRight className="w-5 h-5 text-purple-600 dark:text-purple-400 transform rotate-90" />
                          <span className="text-xs font-semibold text-purple-600 dark:text-purple-400">Build</span>
                        </div>
                      </div>
                    </div>

                    {/* Development Phase */}
                    <div className="flow-phase">
                      <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-slate-700 dark:to-slate-600 rounded-xl p-4 border border-purple-200 dark:border-purple-500/40 flex items-center gap-3 hover:shadow-md transition-all group">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                          <Code2 className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-gray-900 dark:text-white">Development</div>
                          <div className="text-xs text-gray-600 dark:text-gray-300">Agile & Scrum-based</div>
                        </div>
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="flow-arrow">
                      <div className="flex justify-center py-2">
                        <div className="flex flex-col items-center gap-1">
                          <ArrowRight className="w-5 h-5 text-purple-600 dark:text-purple-400 transform rotate-90" />
                          <span className="text-xs font-semibold text-purple-600 dark:text-purple-400">Test</span>
                        </div>
                      </div>
                    </div>

                    {/* Testing Phase */}
                    <div className="flow-phase">
                      <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-slate-700 dark:to-slate-600 rounded-xl p-4 border border-purple-200 dark:border-purple-500/40 flex items-center gap-3 hover:shadow-md transition-all group">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                          <Gauge className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-gray-900 dark:text-white">QA & Testing</div>
                          <div className="text-xs text-gray-600 dark:text-gray-300">99.9% uptime</div>
                        </div>
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="flow-arrow">
                      <div className="flex justify-center py-2">
                        <div className="flex flex-col items-center gap-1">
                          <ArrowRight className="w-5 h-5 text-purple-600 dark:text-purple-400 transform rotate-90" />
                          <span className="text-xs font-semibold text-purple-600 dark:text-purple-400">Deploy</span>
                        </div>
                      </div>
                    </div>

                    {/* Launch Phase */}
                    <div className="flow-phase">
                      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-4 flex items-center gap-3 shadow-md hover:shadow-lg transition-all group">
                        <div className="w-8 h-8 group-hover:scale-110 transition-transform">
                          <Rocket className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">Production Ready</div>
                          <div className="text-xs text-white/90">Live & optimized</div>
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


      {/* What We Build - Grid Layout */}
      <section className="py-14 bg-gradient-to-br from-purple-50/50 to-pink-50/30 dark:from-purple-950/10 dark:to-pink-950/10 border-y border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-3">
              What We Build
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Complete enterprise mobile solutions with every component you need
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {deliverables.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Card
                  key={idx}
                  className="border-2 border-gray-200 dark:border-gray-700 hover:border-purple-500 dark:hover:border-purple-500 transition-all duration-300 bg-white dark:bg-[#1a1a1a] hover:shadow-md"
                >
                  <CardContent className="p-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500/10 to-pink-500/10 dark:from-purple-500/20 dark:to-pink-500/20 rounded-lg flex items-center justify-center mb-3 border-2 border-purple-500/20">
                      <Icon className="w-5 h-5 text-purple-600 dark:text-pink-500" />
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* SDLC Process - Full Height Cards */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-3">
              Development Process
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-400">
              Proven SDLC methodology ensuring quality and timely delivery
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <Card
                  key={idx}
                  className="border-2 border-gray-200 dark:border-gray-700 hover:border-purple-500 dark:hover:border-purple-500 transition-all duration-300 bg-white dark:bg-[#1a1a1a] hover:shadow-lg group relative overflow-hidden h-full"
                >
                  {/* Left border accent on hover */}
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <CardContent className="p-6 h-full flex flex-col">
                    {/* Header with icon and title */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500/10 to-pink-500/10 dark:from-purple-500/20 dark:to-pink-500/20 rounded-xl flex items-center justify-center border-2 border-purple-500/20 group-hover:border-purple-500 transition-colors flex-shrink-0">
                        <Icon className="w-6 h-6 text-purple-600 dark:text-pink-500" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                          {step.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    {/* Details list - grows to fill space */}
                    <div className="space-y-3 mt-4">
                      {step.details.map((detail, dIdx) => (
                        <div key={dIdx} className="flex items-center gap-3">
                          <CheckCircle2 className="w-4 h-4 text-purple-600 dark:text-pink-500 flex-shrink-0" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>


      {/* Features - 3 Cards Only */}
      <section className="py-14 bg-gradient-to-br from-purple-50/50 to-pink-50/30 dark:from-purple-950/10 dark:to-pink-950/10 border-y border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-3">
              Core Features
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-400">
              Enterprise-grade capabilities for mobile success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={idx}
                  className="border-2 border-gray-200 dark:border-gray-700 hover:border-purple-500 dark:hover:border-purple-500 transition-all duration-300 bg-white dark:bg-[#1a1a1a] hover:shadow-lg"
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500/10 to-pink-500/10 dark:from-purple-500/20 dark:to-pink-500/20 rounded-lg flex items-center justify-center mb-4 border-2 border-purple-500/20">
                      <Icon className="w-6 h-6 text-purple-600 dark:text-pink-500" />
                    </div>
                    <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technical Stack - Simple Grid */}
      <section className="py-14 bg-white dark:bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-3">
              Technical Stack
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-400">
              Enterprise-grade technology for scalable apps
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {capabilities.map((cap, idx) => (
              <Card
                key={idx}
                className="border-2 border-gray-200 dark:border-gray-700 hover:border-purple-500 dark:hover:border-purple-500 transition-all duration-300 bg-white dark:bg-[#1a1a1a] hover:shadow-md"
              >
                <CardContent className="p-5">
                  <div className="text-3xl font-bold text-purple-600/20 dark:text-pink-500/20 mb-2">
                    {cap.number}
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-3 text-sm">
                    {cap.title}
                  </h3>
                  <ul className="space-y-1">
                    {cap.items.map((item, iIdx) => (
                      <li key={iIdx} className="flex items-start gap-2 text-xs text-gray-700 dark:text-gray-300">
                        <CheckCircle2 className="w-3 h-3 text-purple-600 dark:text-pink-500 flex-shrink-0 mt-0.5" />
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

      {/* CTA Section */}
      <section className="py-14 bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-900 dark:to-pink-900 relative overflow-hidden">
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
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">
            Ready to Build Your Enterprise App?
          </h2>
          <p className="text-base text-white/90 mb-8 max-w-2xl mx-auto">
            Get a comprehensive consultation and project roadmap from our mobile experts
          </p>

          <Link href="/contact">
            <Button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all">
              Schedule Consultation
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
