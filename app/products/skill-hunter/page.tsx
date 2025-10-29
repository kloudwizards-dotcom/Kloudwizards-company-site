"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import {
    ArrowRight,
    Target,
    Edit3,
    Zap,
    BarChart3,
    TrendingUp,
    Map,
    Mic,
    BookOpen,
    Bot,
    FileText,
    Smartphone,
    Globe,
    Sparkles,
    Users,
    Star,
    Calendar,
} from "lucide-react"

export default function SkillHunterPage() {
    const modules = [
        {
            id: "resume",
            title: "Resume Builder",
            description: "Create ATS-optimized resumes that get you past the bots and into interviews",
            features: [
                {
                    icon: Target,
                    title: "ATS Optimization",
                    stat: "90%",
                    label: "Higher ATS pass rate",
                },
                {
                    icon: Edit3,
                    title: "AI Content Generation",
                    label: "Create impactful bullet points",
                },
                {
                    icon: Zap,
                    title: "Real-Time Feedback",
                    label: "Grammar, formatting, keyword optimization",
                },
                {
                    icon: BarChart3,
                    title: "Score Tracking",
                    label: "Resume strength meter",
                },
            ],
        },
        {
            id: "counselor",
            title: "Career Counselor",
            description: "Get personalized guidance to accelerate your career growth",
            features: [
                {
                    icon: TrendingUp,
                    title: "Skill Gap Analysis",
                    label: "Identify upskilling opportunities",
                },
                {
                    icon: Map,
                    title: "Career Pathing",
                    label: "Personalized roadmap based on goals",
                },
                {
                    icon: Mic,
                    title: "Mock Interviews",
                    label: "AI-powered practice with STAR method feedback",
                },
                {
                    icon: BookOpen,
                    title: "Learning Recommendations",
                    label: "Curated courses & certifications",
                },
            ],
        },
        {
            id: "jobhunter",
            title: "AI Job Hunter",
            description: "Let AI do the heavy lifting while you focus on preparing for interviews",
            features: [
                {
                    icon: Bot,
                    title: "Smart Job Matching",
                    stat: "5X",
                    label: "More relevant job recommendations",
                },
                {
                    icon: FileText,
                    title: "Auto-Application",
                    stat: "10 hours/week",
                    label: "Saved on applications",
                },
                {
                    icon: Smartphone,
                    title: "Application Tracking",
                    label: "Centralized dashboard for all applications",
                },
                {
                    icon: Globe,
                    title: "Network Optimization",
                    label: "LinkedIn connection suggestions",
                },
            ],
        },
    ]

    const successMetrics = [
        {
            icon: Target,
            stat: "3X",
            label: "Faster job placement",
        },
        {
            icon: Users,
            stat: "65%",
            label: "Interview conversion rate",
        },
        {
            icon: Star,
            stat: "4.8/5",
            label: "User satisfaction",
        },
        {
            icon: Calendar,
            stat: "80%",
            label: "Users get offers within 30 days",
        },
    ]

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
                            AI-Powered Career Platform
                        </div>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight text-gray-900">
                            Your{" "}
                            <span className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] bg-clip-text text-transparent">
                                AI-Powered Career Partner
                            </span>
                        </h1>

                        <p className="text-xl text-gray-600 mb-8 font-semibold">
                            Resume Builder + Career Counselor + Job Hunter in One Platform
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/signup">
                                <Button className="bg-[#2a93cb] hover:bg-[#2a93cb]/90 text-white px-8 py-6 text-base font-semibold w-full sm:w-auto">
                                    Start Free Trial
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                            </Link>
                            <Link href="/contact">
                                <Button
                                    variant="outline"
                                    className="border-2 border-gray-300 text-gray-700 px-8 py-6 text-base font-semibold hover:bg-gray-50 w-full sm:w-auto"
                                >
                                    Book Career Consultation
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Three Modules Section - Improved Design */}
            {modules.map((module, moduleIdx) => (
                <section
                    key={module.id}
                    className={`py-14 ${moduleIdx % 2 === 0 ? "bg-gradient-to-br from-blue-50/30 to-cyan-50/20" : "bg-white"
                        }`}
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {/* Module Header */}
                        <div className="text-center mb-12">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                                {module.title}
                            </h2>
                            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                                {module.description}
                            </p>
                        </div>

                        {/* Features Grid */}
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {module.features.map((feature, idx) => {
                                const Icon = feature.icon
                                return (
                                    <div
                                        key={idx}
                                        className="group relative bg-white border-2 border-gray-200 hover:border-[#2a93cb] rounded-xl p-6 transition-all duration-300 hover:shadow-lg"
                                    >
                                        {/* Icon */}
                                        <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 rounded-lg flex items-center justify-center mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                                            <Icon className="w-6 h-6 text-[#2a93cb] group-hover:text-white transition-colors" />
                                        </div>

                                        {/* Stat if exists */}
                                        <div className="text-3xl font-bold text-[#2a93cb] mb-2">{feature.stat}</div>


                                        {/* Title */}
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>

                                        {/* Description */}
                                        <p className="text-sm text-gray-600">{feature.label}</p>

                                        {/* Bottom accent */}
                                        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] rounded-b-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </section>
            ))}

            {/* Success Metrics */}
            <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">Success Metrics</h2>
                        <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                            Real results from real job seekers who used Skill Hunter
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {successMetrics.map((metric, idx) => {
                            const Icon = metric.icon
                            return (
                                <div key={idx} className="text-center group">
                                    <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                                        <Icon className="w-8 h-8 md:w-10 md:h-10 text-[#2a93cb] group-hover:text-white transition-colors" />
                                    </div>

                                    <div className="mb-3">
                                        <div className="text-3xl md:text-4xl font-bold text-[#2a93cb] mb-1">{metric.stat}</div>
                                        <p className="text-xs md:text-sm text-gray-600">{metric.label}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-14 bg-gradient-to-r from-[#2a93cb] to-[#66c6e0]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
                        Ready to Accelerate Your Career?
                    </h2>
                    <p className="text-sm sm:text-base md:text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                        Join thousands of professionals who have landed their dream jobs with Skill Hunter
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/signup">
                            <Button className="bg-white text-[#2a93cb] hover:bg-gray-100 px-8 py-6 text-base font-semibold w-full sm:w-auto">
                                Start Free Trial
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </Link>
                        <Link href="/contact">
                            <Button
                                variant="outline"
                                className="border-2 border-white text-white px-8 py-6 text-base font-semibold hover:bg-white/10 bg-transparent w-full sm:w-auto"
                            >
                                Book Career Consultation
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
