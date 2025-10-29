"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import {
    ArrowRight,
    Search,
    Brain,
    RefreshCw,
    Shield,
    Smartphone,
    Target,
    Clock,
    TrendingUp,
    DollarSign,
    Users,
    Building2,
    Heart,
    Landmark,
    Code,
    CheckCircle2,
    Sparkles,
} from "lucide-react"

export default function EnterpriseSearchPage() {
    const features = [
        {
            icon: Search,
            title: "Unified Search",
            description: "Search across databases, documents, emails, cloud storage",
        },
        {
            icon: Brain,
            title: "AI-Powered Insights",
            description: "NLP-based contextual understanding",
        },
        {
            icon: RefreshCw,
            title: "Real-Time Indexing",
            description: "Always up-to-date information",
        },
        {
            icon: Shield,
            title: "Secure Access",
            description: "Role-based permissions maintained",
        },
        {
            icon: Smartphone,
            title: "Multi-Platform",
            description: "Web, mobile, desktop access",
        },
        {
            icon: Target,
            title: "Smart Filters",
            description: "Department, date, file type, author",
        },
    ]

    const benefits = [
        {
            icon: Clock,
            stat: "70%",
            label: "Reduction in search time",
        },
        {
            icon: TrendingUp,
            stat: "40%",
            label: "Improvement in employee productivity",
        },
        {
            icon: DollarSign,
            stat: "$50K+",
            label: "Annual savings per 100 employees",
        },
        {
            icon: Users,
            stat: "85%",
            label: "Better cross-team collaboration",
        },
    ]

    const useCases = [
        {
            icon: Building2,
            title: "Legal Firms",
            description: "Finding case precedents instantly",
        },
        {
            icon: Heart,
            title: "Healthcare",
            description: "Accessing patient records securely",
        },
        {
            icon: Landmark,
            title: "Financial Institutions",
            description: "Compliance searches and audits",
        },
        {
            icon: Code,
            title: "Tech Companies",
            description: "Searching code repositories",
        },
    ]

    const techStack = [
        "Elasticsearch",
        "Python",
        "React",
        "Azure Cognitive Search",
        "GCP Vertex AI",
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
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2a93cb]/10 to-[#66c6e0]/10 border border-[#66c6e0]/20 text-[#2a93cb] px-4 py-2 rounded-full text-sm font-medium mb-6">
                            <Sparkles className="w-4 h-4" />
                            Enterprise Search Solution
                        </div>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight text-gray-900">
                            Unleash Your Data&apos;s Potential with{" "}
                            <span className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] bg-clip-text text-transparent">
                                Enterprise Search
                            </span>
                        </h1>

                        {/* Problem Statement */}
                        <div className="bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-500 p-6 rounded-lg mb-8">
                            <p className="text-lg font-semibold text-gray-900">
                                Employees waste <span className="text-red-600">2.5 hours/day</span> searching for information across
                                siloed systems
                            </p>
                        </div>

                        <p className="text-base sm:text-lg text-gray-600 mb-8 leading-relaxed">
                            AI-powered global search solution delivering deep insights across enterprise datasets
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/contact">
                                <Button className="bg-[#2a93cb] hover:bg-[#2a93cb]/90 text-white px-8 py-6 text-base font-semibold w-full sm:w-auto">
                                    Request Demo
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                            </Link>
                            <Link href="/pricing">
                                <Button
                                    variant="outline"
                                    className="border-2 border-gray-300 text-gray-700 px-8 py-6 text-base font-semibold hover:bg-gray-50 w-full sm:w-auto"
                                >
                                    See Pricing
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Features Section */}
            <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">Key Features</h2>
                        <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                            Everything you need to transform how your organization finds and uses information
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, idx) => {
                            const Icon = feature.icon
                            return (
                                <Card
                                    key={idx}
                                    className="border border-gray-200 hover:border-[#2a93cb] transition-all duration-300 hover:shadow-lg bg-white"
                                >
                                    <CardHeader>
                                        <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 rounded-lg flex items-center justify-center mb-4">
                                            <Icon className="w-6 h-6 text-[#2a93cb]" />
                                        </div>
                                        <CardTitle className="text-lg md:text-xl font-bold text-gray-900">{feature.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="text-sm md:text-base text-gray-600">
                                            {feature.description}
                                        </CardDescription>
                                    </CardContent>
                                </Card>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Business Benefits Section */}
            <section className="py-14 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">Business Benefits</h2>
                        <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                            Measurable impact on your organization&apos;s efficiency and productivity
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {benefits.map((benefit, idx) => {
                            const Icon = benefit.icon
                            return (
                                <div key={idx} className="text-center group">
                                    <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                                        <Icon className="w-8 h-8 md:w-10 md:h-10 text-[#2a93cb] group-hover:text-white transition-colors" />
                                    </div>

                                    <div className="mb-3">
                                        <div className="text-3xl md:text-4xl font-bold text-[#2a93cb] mb-1">{benefit.stat}</div>
                                        <p className="text-xs md:text-sm text-gray-600">{benefit.label}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Use Cases Section */}
            <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">Use Cases</h2>
                        <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                            Trusted by leading organizations across industries
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {useCases.map((useCase, idx) => {
                            const Icon = useCase.icon
                            return (
                                <Card
                                    key={idx}
                                    className="border border-gray-200 hover:border-[#2a93cb] transition-all duration-300 hover:shadow-lg bg-white text-center"
                                >
                                    <CardHeader>
                                        <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                                            <Icon className="w-6 h-6 text-[#2a93cb]" />
                                        </div>
                                        <CardTitle className="text-lg font-bold text-gray-900">{useCase.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="text-sm text-gray-600">{useCase.description}</CardDescription>
                                    </CardContent>
                                </Card>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Tech Stack Section */}
            <section className="py-14 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">Technology Stack</h2>
                        <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                            Built with industry-leading technologies for performance and reliability
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4">
                        {techStack.map((tech, idx) => (
                            <div
                                key={idx}
                                className="px-6 py-3 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 border border-[#2a93cb]/20 rounded-full text-[#2a93cb] font-semibold text-sm hover:from-[#2a93cb] hover:to-[#66c6e0] hover:text-white transition-all cursor-default"
                            >
                                {tech}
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
                        Join leading organizations who have already revolutionized how they access information
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/contact">
                            <Button className="bg-white text-[#2a93cb] hover:bg-gray-100 px-8 py-6 text-base font-semibold w-full sm:w-auto">
                                Request Demo
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </Link>
                        <Link href="/pricing">
                            <Button
                                variant="outline"
                                className="border-2 border-white text-white px-8 py-6 text-base font-semibold hover:bg-white/10 bg-transparent w-full sm:w-auto"
                            >
                                See Pricing
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
