"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import {
    ArrowRight,
    Network,
    Zap,
    RefreshCw,
    ShoppingCart,
    User,
    Gift,
    Package,
    Bot,
    Truck,
    TrendingUp,
    Lightbulb,
    DollarSign,
    Users,
    Clock,
    Target,
    Sparkles,
    Shirt,
    Monitor,
    ShoppingBag,
    Heart,
    CheckCircle2,
} from "lucide-react"

export default function NextGenRetailPage() {
    const networkFeatures = [
        {
            title: "Connect disparate POS, e-commerce, inventory systems",
        },
        {
            title: "Single API for multiple retail networks",
        },
        {
            title: "Real-time synchronization",
        },
    ]

    const customerExperience = [
        {
            icon: ShoppingCart,
            title: "Omnichannel Shopping",
            description: "Browse online, buy in-store, return anywhere",
        },
        {
            icon: User,
            title: "360° Customer View",
            description: "Unified profiles across channels",
        },
        {
            icon: Gift,
            title: "Loyalty Integration",
            description: "Points work everywhere",
        },
    ]

    const inventoryFeatures = [
        {
            icon: Package,
            title: "Real-Time Visibility",
            description: "Across all locations",
        },
        {
            icon: Bot,
            title: "AI Demand Forecasting",
            stat: "40%",
            description: "Reduction in stockouts",
        },
        {
            icon: Truck,
            title: "Optimized Fulfillment",
            description: "Ship from nearest location",
        },
    ]

    const analyticsFeatures = [
        {
            icon: TrendingUp,
            title: "Cross-Channel Attribution",
            description: "Understand customer journey",
        },
        {
            icon: Lightbulb,
            title: "Behavioral Analytics",
            description: "Personalization engine",
        },
        {
            icon: DollarSign,
            title: "Revenue Optimization",
            description: "Dynamic pricing",
        },
    ]

    const businessImpact = [
        {
            icon: Users,
            stat: "30%",
            label: "Increase in customer retention",
        },
        {
            icon: DollarSign,
            stat: "25%",
            label: "Growth in cross-channel sales",
        },
        {
            icon: Clock,
            stat: "50%",
            label: "Faster order fulfillment",
        },
        {
            icon: Target,
            stat: "2X",
            label: "Customer lifetime value",
        },
    ]

    const techStack = [
        { name: "Microservices on GCP/Azure", icon: Network },
        { name: "Real-time event streaming (Kafka)", icon: Zap },
        { name: "GraphQL API layer", icon: RefreshCw },
        { name: "React/React Native frontend", icon: Monitor },
    ]

    const industries = [
        {
            icon: Shirt,
            title: "Fashion & Apparel",
            description: "Unified inventory across stores and online",
        },
        {
            icon: Monitor,
            title: "Electronics Retail",
            description: "Real-time stock updates and pricing",
        },
        {
            icon: ShoppingBag,
            title: "Grocery & FMCG",
            description: "Fresh inventory management and fulfillment",
        },
        {
            icon: Heart,
            title: "Pharmacy Chains",
            description: "Prescription tracking across locations",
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
                            Omnichannel Retail Platform
                        </div>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight text-gray-900">
                            Connect Digital & Physical Worlds -{" "}
                            <span className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] bg-clip-text text-transparent">
                                Retail Reimagined
                            </span>
                        </h1>

                        {/* Problem Statement */}
                        <div className="bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-500 p-6 rounded-lg mb-8">
                            <p className="text-lg font-semibold text-gray-900">
                                <span className="text-red-600">73%</span> of retailers struggle with fragmented customer experience
                                across channels
                            </p>
                        </div>

                        <p className="text-base sm:text-lg text-gray-600 mb-8 leading-relaxed">
                            Super-aggregator platform creating unified marketplace for retail networks
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/demo">
                                <Button className="bg-[#2a93cb] hover:bg-[#2a93cb]/90 text-white px-8 py-6 text-base font-semibold w-full sm:w-auto">
                                    See Platform Demo
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                            </Link>
                            <Link href="/roi-calculator">
                                <Button
                                    variant="outline"
                                    className="border-2 border-gray-300 text-gray-700 px-8 py-6 text-base font-semibold hover:bg-gray-50 w-full sm:w-auto"
                                >
                                    Calculate ROI
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Network Aggregation Section */}
            <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <div className="inline-block bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] text-white px-4 py-1 rounded-full text-sm font-semibold mb-3">
                            Capability 1
                        </div>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">Network Aggregation</h2>
                        <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                            Seamlessly connect all your retail systems under one unified platform
                        </p>
                    </div>

                    <Card className="border-2 border-[#2a93cb]/20 bg-white shadow-lg max-w-3xl mx-auto">
                        <CardContent className="p-8">
                            <div className="space-y-4">
                                {networkFeatures.map((feature, idx) => (
                                    <div key={idx} className="flex items-start gap-3">
                                        <CheckCircle2 className="w-6 h-6 text-[#2a93cb] flex-shrink-0 mt-0.5" />
                                        <p className="text-base text-gray-700">{feature.title}</p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* Unified Customer Experience Section */}
            <section className="py-14 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <div className="inline-block bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] text-white px-4 py-1 rounded-full text-sm font-semibold mb-3">
                            Capability 2
                        </div>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                            Unified Customer Experience
                        </h2>
                        <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                            Deliver consistent experience across all touchpoints
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {customerExperience.map((feature, idx) => {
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
                                        <CardTitle className="text-lg font-bold text-gray-900">{feature.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="text-sm text-gray-600">{feature.description}</CardDescription>
                                    </CardContent>
                                </Card>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Smart Inventory Management Section */}
            <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <div className="inline-block bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] text-white px-4 py-1 rounded-full text-sm font-semibold mb-3">
                            Capability 3
                        </div>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                            Smart Inventory Management
                        </h2>
                        <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                            AI-powered inventory optimization across all locations
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {inventoryFeatures.map((feature, idx) => {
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
                                        {feature.stat && (
                                            <div className="text-3xl font-bold text-[#2a93cb] mb-2">{feature.stat}</div>
                                        )}
                                        <CardTitle className="text-lg font-bold text-gray-900">{feature.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="text-sm text-gray-600">{feature.description}</CardDescription>
                                    </CardContent>
                                </Card>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Analytics & Insights Section */}
            <section className="py-14 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <div className="inline-block bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] text-white px-4 py-1 rounded-full text-sm font-semibold mb-3">
                            Capability 4
                        </div>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">Analytics & Insights</h2>
                        <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                            Data-driven decision making for revenue growth
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {analyticsFeatures.map((feature, idx) => {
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
                                        <CardTitle className="text-lg font-bold text-gray-900">{feature.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="text-sm text-gray-600">{feature.description}</CardDescription>
                                    </CardContent>
                                </Card>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Business Impact Section */}
            <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">Business Impact</h2>
                        <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                            Measurable results that drive retail transformation
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {businessImpact.map((impact, idx) => {
                            const Icon = impact.icon
                            return (
                                <div key={idx} className="text-center group">
                                    <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                                        <Icon className="w-8 h-8 md:w-10 md:h-10 text-[#2a93cb] group-hover:text-white transition-colors" />
                                    </div>

                                    <div className="mb-3">
                                        <div className="text-3xl md:text-4xl font-bold text-[#2a93cb] mb-1">{impact.stat}</div>
                                        <p className="text-xs md:text-sm text-gray-600">{impact.label}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Technology Architecture Section */}
            <section className="py-14 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                            Technology Architecture
                        </h2>
                        <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                            Built on enterprise-grade technology stack for scalability and performance
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {techStack.map((tech, idx) => {
                            const Icon = tech.icon
                            return (
                                <Card
                                    key={idx}
                                    className="border border-gray-200 hover:border-[#2a93cb] transition-all duration-300 hover:shadow-lg bg-white text-center"
                                >
                                    <CardContent className="p-6">
                                        <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                                            <Icon className="w-6 h-6 text-[#2a93cb]" />
                                        </div>
                                        <p className="text-sm font-semibold text-gray-900">{tech.name}</p>
                                    </CardContent>
                                </Card>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Target Industries Section */}
            <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">Target Industries</h2>
                        <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                            Tailored solutions for diverse retail sectors
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {industries.map((industry, idx) => {
                            const Icon = industry.icon
                            return (
                                <Card
                                    key={idx}
                                    className="border border-gray-200 hover:border-[#2a93cb] transition-all duration-300 hover:shadow-lg bg-white text-center"
                                >
                                    <CardHeader>
                                        <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                                            <Icon className="w-6 h-6 text-[#2a93cb]" />
                                        </div>
                                        <CardTitle className="text-lg font-bold text-gray-900">{industry.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="text-sm text-gray-600">{industry.description}</CardDescription>
                                    </CardContent>
                                </Card>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-14 bg-gradient-to-r from-[#2a93cb] to-[#66c6e0]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
                        Ready to Transform Your Retail Business?
                    </h2>
                    <p className="text-sm sm:text-base md:text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                        See how Next Gen Retail can unify your channels and drive growth
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/demo">
                            <Button className="bg-white text-[#2a93cb] hover:bg-gray-100 px-8 py-6 text-base font-semibold w-full sm:w-auto">
                                See Platform Demo
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </Link>
                        <Link href="/roi-calculator">
                            <Button
                                variant="outline"
                                className="border-2 border-white text-white px-8 py-6 text-base font-semibold hover:bg-white/10 bg-transparent w-full sm:w-auto"
                            >
                                Calculate ROI
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
