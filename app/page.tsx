"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  Cloud,
  Cpu,
  Smartphone,
  Shield,
  Zap,
  Users,
  TrendingUp,
  Search,
  Users2,
  ShoppingCart,
  MessageSquare,
  GitBranch,
  BarChart3,
  Radio,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import Image from "next/image";

export default function Home() {
  const products = [
    {
      name: "Enterprise Search",
      icon: Search,
      description:
        "Robust global search solution delivering deep, useful insights on your enterprise datasets.",
      href: "/products/enterprise-search",
    },
    {
      name: "Skill Hunter",
      icon: Users2,
      description:
        "AI-powered talent matching and career acceleration platform for modern hiring.",
      href: "/products/skill-hunter",
    },
    {
      name: "Next Gen Retail",
      icon: ShoppingCart,
      description:
        "Omnichannel retail platform connecting digital and physical worlds seamlessly.",
      href: "/products/next-gen-retail",
    },
    {
      name: "Language Therapist",
      icon: MessageSquare,
      description:
        "AI-powered communication mastery platform for speech and language improvement.",
      href: "/products/language-therapist",
    },
  ];

  const solutions = [
    {
      name: "Cloud Migration",
      icon: GitBranch,
      href: "/solutions/cloud-migration",
    },
    {
      name: "Enterprise Mobile App",
      icon: Smartphone,
      href: "/solutions/mobile-app",
    },
    {
      name: "Data Analytics & AI",
      icon: BarChart3,
      href: "/solutions/data-analytics",
    },
    { name: "Internet of Things", icon: Radio, href: "/solutions/iot" },
  ];

  const services = [
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description:
        "Migrate, modernize, and optimize your infrastructure across multi-cloud environments.",
      benefits: [
        "Multi-cloud architecture",
        "Cost optimization",
        "24/7 monitoring",
      ],
    },
    {
      icon: Cpu,
      title: "AI & GenAI Products",
      description:
        "Build intelligent applications powered by cutting-edge artificial intelligence.",
      benefits: ["Custom AI models", "GenAI integration", "ML pipelines"],
    },
    {
      icon: Smartphone,
      title: "IoT & Edge Computing",
      description:
        "Connect physical and digital worlds with seamless edge computing solutions.",
      benefits: [
        "Real-time processing",
        "Edge analytics",
        "Sensor integration",
      ],
    },
  ];

  const whyUs = [
    {
      icon: Shield,
      title: "Multi-Cloud Expertise",
      description:
        "GCP, Azure, AWS certified architects with proven track record",
      stat: "15+",
      label: "Certifications",
    },
    {
      icon: Zap,
      title: "Product + Services",
      description: "Complete end-to-end solutions tailored to your needs",
      stat: "100+",
      label: "Projects",
    },
    {
      icon: TrendingUp,
      title: "Outcome-Oriented",
      description: "Focused on measurable business results and ROI",
      stat: "54%",
      label: "Avg Cost Reduction",
    },
    {
      icon: Users,
      title: "80+ Years Experience",
      description: "Industry-leading expertise and trusted partnerships",
      stat: "80+",
      label: "Years Combined",
    },
  ];

  const metrics = [
    { stat: "54%", label: "Average Cost Reduction in Cloud Migration" },
    { stat: "30%", label: "Faster Analytics with Data Lake Modernization" },
    { stat: "98%", label: "SOP Compliance in Manufacturing" },
    { stat: "15%", label: "Crop Yield Increase with IoT Solutions" },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a]">
      <Header />

      {/* Hero Section */}
      <section
        id="home"
        className="relative overflow-hidden bg-white dark:bg-[#0a0a0a] py-20 md:py-28"
      >
        <style>{`
    @keyframes fadeInDown {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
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
    
    @keyframes slideInRight {
      from {
        opacity: 0;
        transform: translateX(30px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
    
    @keyframes bounce-slow {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
    
    .hero-badge { animation: fadeInDown 0.8s ease-out; }
    .hero-title { animation: slideInLeft 0.8s ease-out 0.1s forwards; opacity: 0; }
    .hero-desc { animation: slideInLeft 0.8s ease-out 0.2s forwards; opacity: 0; }
    .hero-buttons { animation: fadeInUp 0.8s ease-out 0.3s forwards; opacity: 0; }
    .hero-image { animation: slideInRight 0.8s ease-out 0.2s forwards; opacity: 0; }
    .bouncing-icon { animation: bounce-slow 3s ease-in-out infinite; }
  `}</style>

        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/40 via-white to-cyan-50/30 dark:from-blue-950/20 dark:via-[#0a0a0a] dark:to-cyan-950/10"></div>

        {/* Animated background dots */}
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #2a93cb 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          ></div>
        </div>

        {/* Animated gradient orbs */}
        <div className="absolute top-0 -right-40 w-80 h-80 bg-gradient-to-br from-[#2a93cb]/20 to-[#66c6e0]/10 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-[#66c6e0]/20 to-[#2a93cb]/10 rounded-full blur-3xl opacity-40"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center relative">
            {/* LEFT SIDE */}
            <div>
              <div className="hero-badge inline-flex items-center gap-2 bg-gradient-to-r from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 border border-[#66c6e0]/20 dark:border-[#66c6e0]/30 text-[#2a93cb] dark:text-[#66c6e0] px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                AI-Powered Cloud Excellence
              </div>

              <h1 className="hero-title text-5xl sm:text-6xl md:text-7xl font-bold  leading-tight text-gray-900 dark:text-white">
                Transform Your{" "}
                <span className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] bg-clip-text text-transparent">
                  Business
                </span>
              </h1>

              <p className="hero-desc text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed max-w-lg">
                World-class Cloud Solutions across GCP & Azure. Migrate,
                modernize, and scale with confidence.
              </p>

              <div className="hero-buttons flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] hover:from-[#2a93cb]/90 hover:to-[#66c6e0]/90 text-white px-8 py-6 text-base font-semibold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                    Get Started
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="#products">
                  <Button
                    variant="outline"
                    className="border-2 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-white/5 px-8 py-6 text-base font-semibold rounded-lg transition-all duration-300"
                  >
                    Explore Products
                  </Button>
                </Link>
              </div>
            </div>

            {/* RIGHT SIDE - VISUAL */}
            <div className="absolute hero-image hidden lg:flex justify-center items-center w-[45vw]  bottom-[-60] right-[-30] m">
              <div className=" w-full  ">
                {/* Animated background glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#2a93cb]/30 to-[#66c6e0]/20 rounded-6xl blur-2xl"></div>

                <Image
                  src={"/hero2.png"}
                  alt="hero"
                  width={2000}
                  height={2000}
                  className=""
                />
                {/* Main card */}
                {/* <div className="relative bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/40 dark:to-cyan-950/30 rounded-3xl p-8 border-2 border-blue-100/50 dark:border-blue-800/30 backdrop-blur-xl shadow-2xl h-full flex flex-col items-center justify-center gap-8"> */}
                {/* Cloud icon */}
                {/* <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] rounded-full blur-2xl opacity-40"></div>
                    <div className="relative w-28 h-28 bg-gradient-to-br from-[#2a93cb] to-[#66c6e0] rounded-full flex items-center justify-center shadow-lg bouncing-icon">
                      <Cloud className="w-14 h-14 text-white" />
                    </div>
                  </div> */}

                {/* Feature cards */}
                {/* <div className="w-full space-y-3">
                    {[
                      { label: "Multi-Cloud", delay: "0.4s" },
                      { label: "AI & GenAI", delay: "0.5s" },
                      { label: "Enterprise Ready", delay: "0.6s" },
                    ].map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 px-4 py-3 bg-white/60 dark:bg-white/10 backdrop-blur-sm rounded-xl border border-white/30 dark:border-white/20 hover:bg-white/80 dark:hover:bg-white/20 transition-all duration-300"
                        style={{
                          animation: `fadeInUp 0.8s ease-out ${feature.delay} forwards`,
                          opacity: 0,
                        }}
                      >
                        <div className="w-2 h-2 bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] rounded-full"></div>
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">
                          {feature.label}
                        </span>
                      </div>
                    ))}
                  </div> */}
                {/* </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-3 gap-6 md:gap-12">
            <div className="text-center relative">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
                80+
              </div>
              <div className="text-xs sm:text-sm md:text-base text-white/90">
                Years Expertise
              </div>
              <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-12 bg-white/30"></div>
            </div>

            <div className="text-center relative">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
                100+
              </div>
              <div className="text-xs sm:text-sm md:text-base text-white/90">
                Projects
              </div>
              <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-12 bg-white/30"></div>
            </div>

            <div className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
                5
              </div>
              <div className="text-xs sm:text-sm md:text-base text-white/90">
                AI Products
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20 dark:from-blue-950/10 dark:to-cyan-950/5"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              About Kloud Wizards
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Cloud Architects, AI Engineers & Digital Transformation Experts
              dedicated to helping enterprises navigate their cloud journey with
              expertise and innovation.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <Card
                  key={idx}
                  className="overflow-hidden border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 hover:shadow-lg bg-white dark:bg-[#1a1a1a]"
                >
                  <CardHeader>
                    <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-[#2a93cb] dark:text-[#66c6e0]" />
                    </div>
                    <CardTitle className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
                      {service.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent>
                    <CardDescription className="text-sm md:text-base text-gray-600 dark:text-gray-400 mb-4">
                      {service.description}
                    </CardDescription>

                    <ul className="space-y-2">
                      {service.benefits.map((benefit, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-center gap-2 text-xs md:text-sm text-gray-700 dark:text-gray-300"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#2a93cb] dark:text-[#66c6e0] flex-shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-14 bg-white dark:bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Why Kloud Wizards
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Deep technical expertise meets customer-first approach to deliver
              transformative solutions
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="group relative">
                  <div className="border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] rounded-xl p-6 bg-white dark:bg-[#1a1a1a] transition-all duration-300 hover:shadow-lg h-full">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                      <Icon className="w-8 h-8 md:w-10 md:h-10 text-[#2a93cb] dark:text-[#66c6e0] group-hover:text-white transition-colors" />
                    </div>

                    <div className="text-center mb-4">
                      <div className="text-4xl md:text-5xl font-bold text-[#2a93cb] dark:text-[#66c6e0] mb-1">
                        {item.stat}
                      </div>
                      <div className="text-xs md:text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                        {item.label}
                      </div>
                    </div>

                    <h3 className="text-base md:text-lg font-bold text-gray-900 dark:text-white mb-2 text-center">
                      {item.title}
                    </h3>
                    <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 text-center">
                      {item.description}
                    </p>

                    {/* Bottom Hover Line - Centered and Rounded */}
                    <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-[97%] h-1 overflow-hidden rounded-full">
                      <div className="h-full bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section
        id="products"
        className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20 dark:from-blue-950/10 dark:to-cyan-950/5"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Our Products
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              AI-powered solutions designed to solve real-world business
              challenges
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, idx) => {
              const Icon = product.icon;
              return (
                <Link key={idx} href={product.href}>
                  <Card className="group border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 hover:shadow-lg cursor-pointer h-full bg-white dark:bg-[#1a1a1a]">
                    <CardHeader>
                      <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-xl flex items-center justify-center mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                        <Icon className="w-6 h-6 md:w-7 md:h-7 text-[#2a93cb] dark:text-[#66c6e0] group-hover:text-white transition-colors" />
                      </div>
                      <CardTitle className="text-base md:text-lg font-bold text-gray-900 dark:text-white mb-2">
                        {product.name}
                      </CardTitle>
                      <CardDescription className="text-xs md:text-sm text-gray-600 dark:text-gray-400">
                        {product.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent>
                      <div className="flex items-center text-[#2a93cb] dark:text-[#66c6e0] font-semibold text-xs md:text-sm">
                        Explore Solution
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-14 bg-white dark:bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Solutions & Accelerators
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Comprehensive solutions to accelerate your digital transformation
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {solutions.map((solution, idx) => {
              const Icon = solution.icon;
              return (
                <Link key={idx} href={solution.href}>
                  <Card className="group border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] bg-white dark:bg-[#1a1a1a] hover:shadow-lg transition-all duration-300 cursor-pointer h-full">
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                          <Icon className="w-6 h-6 md:w-7 md:h-7 text-[#2a93cb] dark:text-[#66c6e0] group-hover:text-white transition-colors" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-2">
                            {solution.name}
                          </CardTitle>
                          <CardDescription className="text-xs md:text-sm text-gray-600 dark:text-gray-400">
                            Comprehensive solution to transform your business
                            operations and drive innovation.
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs md:text-sm text-gray-500 dark:text-gray-400">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          Enterprise Ready
                        </div>
                        <div className="flex items-center text-[#2a93cb] dark:text-[#66c6e0] font-semibold text-xs md:text-sm">
                          Learn More
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Success Metrics */}
      <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20 dark:from-blue-950/10 dark:to-cyan-950/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Real Results, Real Impact
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Measurable outcomes from real clients across diverse industries
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { ...metrics[0], icon: TrendingUp },
              { ...metrics[1], icon: Zap },
              { ...metrics[2], icon: Shield },
              { ...metrics[3], icon: BarChart3 },
            ].map((metric, idx) => {
              const Icon = metric.icon;
              return (
                <div
                  key={idx}
                  className="group relative border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] rounded-xl p-6 text-center transition-all duration-300 bg-white dark:bg-[#1a1a1a] hover:shadow-lg"
                >
                  {/* Floating Icon */}
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb] to-[#66c6e0] rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="mt-8">
                    <div className="text-4xl sm:text-5xl font-bold text-[#2a93cb] dark:text-[#66c6e0] mb-3">
                      {metric.stat}
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {metric.label}
                    </p>
                  </div>

                  {/* Bottom Hover Bar — now with rounded ends */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[97%] h-1 overflow-hidden rounded-full">
                    <div className="h-full bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="contact"
        className="py-14 bg-white dark:bg-[#0a0a0a] relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-cyan-50/30 dark:from-blue-950/20 dark:to-cyan-950/10"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Ready to Transform Your Business?
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Let our experts help you navigate your cloud journey and unlock the
            power of AI for your organization.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] hover:from-[#2a93cb]/90 hover:to-[#66c6e0]/90 text-white px-7 py-5 text-sm font-semibold">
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
