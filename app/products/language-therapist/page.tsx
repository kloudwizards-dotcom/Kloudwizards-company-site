    "use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import {
  ArrowRight,
  Mic,
  BarChart3,
  FileText,
  Gamepad2,
  MessageSquare,
  BookOpen,
  Users,
  Smartphone,
  TrendingUp,
  Mail,
  Users2,
  Target,
  DollarSign,
  Clock,
  Star,
  Award,
  Shield,
  CheckCircle2,
  Sparkles,
} from "lucide-react"

export default function LanguageTherapistPage() {
  const assessmentFeatures = [
    {
      icon: Mic,
      title: "Voice Analysis",
      description: "AI evaluates pronunciation, fluency, articulation",
    },
    {
      icon: BarChart3,
      title: "Progress Tracking",
      description: "Visual dashboards for parents & therapists",
    },
    {
      icon: FileText,
      title: "Automated Reports",
      description: "Weekly progress summaries",
    },
  ]

  const therapyFeatures = [
    {
      icon: Gamepad2,
      title: "Gamified Exercises",
      description: "Engaging activities for children",
    },
    {
      icon: MessageSquare,
      title: "Real-Time Feedback",
      description: "Immediate pronunciation correction",
    },
    {
      icon: BookOpen,
      title: "Personalized Plans",
      description: "Adapts to individual needs",
    },
    {
      icon: Users,
      title: "Therapist Oversight",
      description: "Remote monitoring & adjustments",
    },
  ]

  const parentPortalFeatures = [
    {
      icon: Smartphone,
      title: "Mobile App",
      description: "Practice anywhere, anytime",
    },
    {
      icon: BarChart3,
      title: "Progress Dashboard",
      description: "Track improvement over time",
    },
    {
      icon: Mail,
      title: "Exercise Reminders",
      description: "Maintain consistency",
    },
    {
      icon: Users2,
      title: "Community Support",
      description: "Connect with other parents",
    },
  ]

  const clinicalOutcomes = [
    {
      icon: Target,
      stat: "85%",
      label: "Improvement in speech clarity (6 months)",
    },
    {
      icon: DollarSign,
      stat: "60%",
      label: "Cost reduction vs traditional therapy",
    },
    {
      icon: Clock,
      stat: "3X",
      label: "More practice time (home + clinic)",
    },
    {
      icon: Star,
      stat: "4.9/5",
      label: "Parent satisfaction rating",
    },
  ]

  const certifications = [
    {
      icon: Shield,
      title: "HIPAA Compliant",
      description: "Full data security and privacy protection",
    },
    {
      icon: Award,
      title: "APA Approved Methods",
      description: "Evidence-based therapeutic approaches",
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
              AI-Powered Speech Therapy
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight text-gray-900">
              <span className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] bg-clip-text text-transparent">
                AI-Powered Speech Therapy
              </span>{" "}
              - Accessible, Affordable, Effective
            </h1>

            {/* Market Problem */}
            <div className="bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-500 p-6 rounded-lg mb-8">
              <p className="text-lg font-semibold text-gray-900">
                <span className="text-red-600">1 in 12</span> children have speech disorders. Only{" "}
                <span className="text-red-600">60%</span> get proper therapy due to cost & access barriers
              </p>
            </div>

            <p className="text-base sm:text-lg text-gray-600 mb-8 leading-relaxed">
              Breaking down barriers to quality speech therapy with AI-powered assessment, therapy, and parent support
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/assessment">
                <Button className="bg-[#2a93cb] hover:bg-[#2a93cb]/90 text-white px-8 py-6 text-base font-semibold w-full sm:w-auto">
                  Start Free Assessment
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  className="border-2 border-gray-300 text-gray-700 px-8 py-6 text-base font-semibold hover:bg-gray-50 w-full sm:w-auto"
                >
                  Talk to Specialist
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Assessment Module Section */}
      <section className="py-10 bg-gradient-to-br from-blue-50/30 to-cyan-50/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Comprehensive Speech Assessment
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              AI-powered voice analysis for accurate diagnosis and progress tracking
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {assessmentFeatures.map((feature, idx) => {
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

      {/* Therapy Module Section */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Interactive Therapy Sessions
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Engaging, personalized therapy with real-time feedback and professional oversight
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {therapyFeatures.map((feature, idx) => {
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

      {/* Parent Portal Section */}
      <section className="py-10 bg-gradient-to-br from-blue-50/30 to-cyan-50/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Empower Parents in the Journey
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Stay connected, track progress, and support your child&apos;s development
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {parentPortalFeatures.map((feature, idx) => {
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

      {/* Clinical Outcomes Section */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">Clinical Outcomes</h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Proven results that demonstrate real improvement in speech development
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {clinicalOutcomes.map((outcome, idx) => {
              const Icon = outcome.icon
              return (
                <div key={idx} className="text-center group">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                    <Icon className="w-8 h-8 md:w-10 md:h-10 text-[#2a93cb] group-hover:text-white transition-colors" />
                  </div>

                  <div className="mb-3">
                    <div className="text-3xl md:text-4xl font-bold text-[#2a93cb] mb-1">{outcome.stat}</div>
                    <p className="text-xs md:text-sm text-gray-600">{outcome.label}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Trusted & Certified
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Meeting the highest standards in healthcare and therapeutic practice
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {certifications.map((cert, idx) => {
              const Icon = cert.icon
              return (
                <Card
                  key={idx}
                  className="border-2 border-[#2a93cb]/20 hover:border-[#2a93cb] transition-all duration-300 hover:shadow-lg bg-white"
                >
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#2a93cb] to-[#66c6e0] rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{cert.title}</h3>
                    <p className="text-sm text-gray-600">{cert.description}</p>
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
            Ready to Start Your Child&apos;s Speech Journey?
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of families who have seen remarkable improvements with our AI-powered therapy platform
          </p>

          
        </div>
      </section>

      <Footer />
    </div>
  )
}
