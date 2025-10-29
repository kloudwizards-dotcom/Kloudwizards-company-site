"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import {
    ArrowRight,
    Cloud,
    Zap,
    Shield,
    TrendingUp,
    CheckCircle2,
    Download,
    Sparkles,
    Clock,
    DollarSign,
    Lock,
    FileCheck,
} from "lucide-react"

export default function CloudMigrationPage() {
    const statistics = [
        { icon: Cloud, stat: "54%", label: "Cost reduction vs on-premise" },
        { icon: Zap, stat: "3X", label: "Faster deployment cycles" },
        { icon: Lock, stat: "99.95%", label: "Uptime guarantee" },
        { icon: TrendingUp, stat: "80+", label: "Successful migrations" },
    ]

    const challenges = [
        {
            challenge: "Legacy system compatibility",
            solution: "Re-architecture + containerization",
            result: "Zero functionality loss",
        },
        {
            challenge: "Data migration at scale",
            solution: "Automated transfer with validation",
            result: "<2 hours downtime",
        },
        {
            challenge: "Cost unpredictability",
            solution: "Real-time cost modeling",
            result: "30% under budget",
        },
        {
            challenge: "Security compliance",
            solution: "Built-in governance frameworks",
            result: "100% audit compliance",
        },
        {
            challenge: "Skills gap",
            solution: "24/7 support + training",
            result: "90% team adoption in 30 days",
        },
    ]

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
            features: [
                "Performance tuning",
                "Cost monitoring",
                "Team training",
            ],
            deliverable: "Optimized operations",
        },
    ]

    const services = [
        { name: "VM Migration", gcp: true, azure: true, aws: true },
        { name: "Database Migration", gcp: true, azure: true, aws: true },
        { name: "Kubernetes Migration", gcp: true, azure: true, aws: true },
        { name: "Data Lake Setup", gcp: true, azure: true, aws: true },
        { name: "Security Hardening", gcp: true, azure: true, aws: true },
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
                            Cloud Migration Services
                        </div>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight text-gray-900">
                            Seamless{" "}
                            <span className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] bg-clip-text text-transparent">
                                Cloud Migration
                            </span>{" "}
                            with Zero Business Disruption
                        </h1>

                        <p className="text-base sm:text-lg text-gray-600 mb-8 leading-relaxed">
                            Enterprise-grade cloud migration services for GCP, Azure, and AWS with proven methodologies
                            and zero downtime
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/assessment">
                                <Button className="bg-[#2a93cb] hover:bg-[#2a93cb]/90 text-white px-8 py-6 text-base font-semibold w-full sm:w-auto">
                                    Get Free Migration Assessment
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                            </Link>
                            <Link href="/migration-guide">
                                <Button
                                    variant="outline"
                                    className="border-2 border-gray-300 text-gray-700 px-8 py-6 text-base font-semibold hover:bg-gray-50 w-full sm:w-auto"
                                >
                                    <Download className="w-4 h-4 mr-2" />
                                    Download Migration Guide
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Statistics Section */}
            <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {statistics.map((stat, idx) => {
                            const Icon = stat.icon
                            return (
                                <div key={idx} className="text-center group">
                                    <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                                        <Icon className="w-8 h-8 md:w-10 md:h-10 text-[#2a93cb] group-hover:text-white transition-colors" />
                                    </div>
                                    <div className="text-3xl md:text-4xl font-bold text-[#2a93cb] mb-2">{stat.stat}</div>
                                    <p className="text-xs md:text-sm text-gray-600">{stat.label}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Challenges We Solve Section */}
            <section className="py-14 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                            Migration Challenges We Solve
                        </h2>
                        <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                            Comprehensive solutions for every cloud migration challenge
                        </p>
                    </div>

                    <div className="space-y-4">
                        {challenges.map((item, idx) => (
                            <Card key={idx} className="border-2 border-gray-200 hover:border-[#2a93cb] transition-all duration-300 bg-white">
                                <CardContent className="p-6">
                                    <div className="grid md:grid-cols-3 gap-6 items-center">
                                        <div>
                                            <div className="text-sm font-semibold text-gray-500 mb-1">Challenge</div>
                                            <div className="text-base font-bold text-gray-900">{item.challenge}</div>
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-gray-500 mb-1">Our Solution</div>
                                            <div className="text-base text-gray-700">{item.solution}</div>
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-gray-500 mb-1">Result</div>
                                            <div className="text-base font-bold text-[#2a93cb]">{item.result}</div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4-Phase Approach Section */}
            <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                            Our 4-Phase Approach
                        </h2>
                        <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                            Proven methodology for successful cloud migration
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {phases.map((phase, idx) => (
                            <Card key={idx} className="border border-gray-200 hover:border-[#2a93cb] transition-all duration-300 bg-white">
                                <CardContent className="p-6">
                                    <div className="text-5xl font-bold text-[#2a93cb]/20 mb-3">{phase.number}</div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-1">{phase.title}</h3>
                                    <div className="text-sm text-gray-500 mb-4">{phase.duration}</div>

                                    <ul className="space-y-2 mb-4">
                                        {phase.features.map((feature, fIdx) => (
                                            <li key={fIdx} className="flex items-start gap-2 text-sm text-gray-700">
                                                <CheckCircle2 className="w-4 h-4 text-[#2a93cb] flex-shrink-0 mt-0.5" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="pt-4 border-t border-gray-200">
                                        <div className="text-xs font-semibold text-gray-500 mb-1">Deliverable</div>
                                        <div className="text-sm font-bold text-[#2a93cb]">{phase.deliverable}</div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Migration Services Matrix Section */}
            <section className="py-14 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                            Migration Services Matrix
                        </h2>
                        <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                            Comprehensive support across all major cloud providers
                        </p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse bg-white rounded-lg overflow-hidden shadow-lg">
                            <thead>
                                <tr className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0]">
                                    <th className="px-6 py-4 text-left text-sm font-bold text-white">Service</th>
                                    <th className="px-6 py-4 text-center text-sm font-bold text-white">GCP</th>
                                    <th className="px-6 py-4 text-center text-sm font-bold text-white">Azure</th>
                                    <th className="px-6 py-4 text-center text-sm font-bold text-white">AWS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {services.map((service, idx) => (
                                    <tr
                                        key={idx}
                                        className={`border-b border-gray-200 ${
                                            idx % 2 === 0 ? "bg-gray-50" : "bg-white"
                                        } hover:bg-blue-50 transition-colors`}
                                    >
                                        <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                                            {service.name}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            {service.gcp && (
                                                <CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" />
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            {service.azure && (
                                                <CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" />
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            {service.aws && (
                                                <CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" />
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Case Study Preview Section */}
            <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Card className="border-2 border-[#2a93cb] bg-white shadow-xl">
                        <CardContent className="p-8 md:p-12">
                            <div className="text-center">
                                <div className="inline-block bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] text-white px-4 py-1 rounded-full text-sm font-semibold mb-4">
                                    Success Story
                                </div>
                                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                                    Banking Client Success
                                </h3>
                                <p className="text-lg text-gray-700 mb-6">
                                    &quot;Banking client migrated <span className="font-bold text-[#2a93cb]">500+ VMs</span>{" "}
                                    to Azure with <span className="font-bold text-[#2a93cb]">&lt;4 hours</span> total
                                    downtime&quot;
                                </p>
                                <Link href="/case-studies">
                                    <Button
                                        variant="outline"
                                        className="border-2 border-[#2a93cb] text-[#2a93cb] hover:bg-[#2a93cb] hover:text-white"
                                    >
                                        Read Full Case Study
                                        <ArrowRight className="w-4 h-4 ml-2" />
                                    </Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-14 bg-gradient-to-r from-[#2a93cb] to-[#66c6e0]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
                        Ready to Start Your Cloud Migration?
                    </h2>
                    <p className="text-sm sm:text-base md:text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                        Get a comprehensive migration assessment and roadmap from our cloud experts
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/assessment">
                            <Button className="bg-white text-[#2a93cb] hover:bg-gray-100 px-8 py-6 text-base font-semibold w-full sm:w-auto">
                                Get Free Migration Assessment
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </Link>
                        <Link href="/migration-guide">
                            <Button
                                variant="outline"
                                className="border-2 border-white text-white px-8 py-6 text-base font-semibold hover:bg-white/10 bg-transparent w-full sm:w-auto"
                            >
                                <Download className="w-4 h-4 mr-2" />
                                Download Migration Guide
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
