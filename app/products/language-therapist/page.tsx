"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  Mic,
  Brain,
  Users,
  Award,
  Sparkles,
  CheckCircle2,
  Heart,
  Zap,
  Globe,
  MessageSquare,
  Headphones,
  TrendingUp,
  Volume2,
} from "lucide-react";

export default function LanguageTherapistPage() {
  const features = [
    {
      icon: Mic,
      title: "AI-Powered Speech Analysis",
      description:
        "Real-time feedback on pronunciation, fluency, and speech patterns",
    },
    {
      icon: Brain,
      title: "Personalized Learning Paths",
      description:
        "Customized exercises based on your specific speech challenges",
    },
    {
      icon: Users,
      title: "Expert Guidance",
      description:
        "Learn from AI-powered insights combined with linguistic expertise",
    },
    {
      icon: Globe,
      title: "Multi-Language Support",
      description: "Practice and improve across multiple languages and accents",
    },
    {
      icon: Award,
      title: "Progress Tracking",
      description: "Detailed analytics showing your improvement over time",
    },
    {
      icon: Heart,
      title: "Confidence Building",
      description:
        "Overcome speech anxiety with supportive, judgment-free practice",
    },
  ];

  const benefits = [
    { icon: Heart, stat: "85%", label: "Users report improved confidence" },
    { icon: TrendingUp, stat: "90%", label: "Reduction in speech anxiety" },
    { icon: Zap, stat: "3X", label: "Faster improvement with AI coaching" },
    { icon: Globe, stat: "24/7", label: "Available anytime, anywhere" },
  ];

  const challenges = [
    {
      challenge: "Stammering & Stuttering",
      solution: "Targeted exercises and real-time feedback",
    },
    {
      challenge: "Accent Reduction",
      solution: "Pronunciation coaching with native speaker models",
    },
    {
      challenge: "Confidence & Shyness",
      solution: "Gradual exposure and supportive practice environment",
    },
    {
      challenge: "Language Fluency",
      solution: "Conversational practice with AI feedback",
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a]">
      <Header />

      {/* Hero Section with Animation */}
      <section className="relative overflow-hidden bg-white dark:bg-[#0a0a0a] py-14 md:py-16">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/20 to-cyan-50/10 dark:from-blue-950/10 dark:to-cyan-950/5"></div>
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #2a93cb 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 border border-[#66c6e0]/20 dark:border-[#66c6e0]/30 text-[#2a93cb] dark:text-[#66c6e0] px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                Vachaspati - Communication Mastery
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight text-gray-900 dark:text-white">
                The Master Key to{" "}
                <span className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] bg-clip-text text-transparent">
                  Fearless Speech
                </span>
              </h1>

              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-7 leading-relaxed">
                Your personal Guru for communication mastery. Leveraging AI and
                deep linguistic therapy, we help you overcome speech barriers.
                Find your true, fluent voice to speak confidently.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start">
                <Link href="/contact">
                  <Button className="bg-[#2a93cb] hover:bg-[#2a93cb]/90 dark:bg-[#66c6e0] dark:hover:bg-[#66c6e0]/90 text-white dark:text-gray-900 px-7 py-5 text-sm font-semibold w-full sm:w-auto">
                    Contact Us
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Speech Journey Visualization - Light & Dark Mode Compatible */}
            <div className="hidden lg:flex justify-center items-center">
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-3xl blur-3xl"></div>

                {/* Light mode: white background, Dark mode: dark background */}
                <div className="relative bg-white dark:bg-gradient-to-br dark:from-gray-900/90 dark:to-gray-800/95 rounded-2xl p-8 border-2 border-gray-200 dark:border-gray-700/50 shadow-xl dark:shadow-none">
                  <div className="space-y-4">
                    {/* Speech Analysis */}
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-700 dark:to-slate-600 rounded-xl p-4 border border-[#2a93cb]/20 dark:border-[#66c6e0]/40 flex items-center gap-3 hover:shadow-md transition-all">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#2a93cb] to-[#66c6e0] rounded-lg flex items-center justify-center shadow-sm">
                        <Mic className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-900 dark:text-white">Speech Analysis</div>
                        <div className="text-xs text-gray-600 dark:text-gray-300">AI-powered feedback</div>
                      </div>
                    </div>

                    {/* Practice Sessions */}
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-700 dark:to-slate-600 rounded-xl p-4 border border-[#2a93cb]/20 dark:border-[#66c6e0]/40 flex items-center gap-3 hover:shadow-md transition-all">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#2a93cb] to-[#66c6e0] rounded-lg flex items-center justify-center shadow-sm">
                        <Headphones className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-900 dark:text-white">Practice Sessions</div>
                        <div className="text-xs text-gray-600 dark:text-gray-300">Personalized exercises</div>
                      </div>
                    </div>

                    {/* Real Conversations */}
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-700 dark:to-slate-600 rounded-xl p-4 border border-[#2a93cb]/20 dark:border-[#66c6e0]/40 flex items-center gap-3 hover:shadow-md transition-all">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#2a93cb] to-[#66c6e0] rounded-lg flex items-center justify-center shadow-sm">
                        <MessageSquare className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-900 dark:text-white">Real Conversations</div>
                        <div className="text-xs text-gray-600 dark:text-gray-300">Apply your skills</div>
                      </div>
                    </div>

                    {/* Confident Speaker */}
                    <div className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] rounded-xl p-4 flex items-center gap-3 shadow-md hover:shadow-lg transition-all">
                      <Volume2 className="w-8 h-8 text-white" />
                      <div className="text-sm font-bold text-white">Confident Speaker!</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* Features Grid */}
      <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20 dark:from-blue-950/10 dark:to-cyan-950/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Key Features
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Comprehensive tools for speech and language improvement
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={idx}
                  className="group border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 hover:shadow-lg bg-white dark:bg-[#1a1a1a]"
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-lg flex items-center justify-center mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                      <Icon className="w-6 h-6 text-[#2a93cb] dark:text-[#66c6e0] group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-14 bg-white dark:bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Proven Results
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Real improvements from users worldwide
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={idx}
                  className="group relative border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] rounded-xl p-6 text-center transition-all duration-300 bg-white dark:bg-[#1a1a1a] hover:shadow-lg"
                >
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb] to-[#66c6e0] rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="text-4xl md:text-5xl font-bold text-[#2a93cb] dark:text-[#66c6e0] mb-3">
                      {benefit.stat}
                    </div>
                    <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {benefit.label}
                    </p>
                  </div>

                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[98%] h-1 overflow-hidden rounded-full">
                    <div className="h-full bg-gradient-to-r from-[#2a93cb] to-[#2a93cb] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Challenges We Address */}
      <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20 dark:from-blue-950/10 dark:to-cyan-950/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Challenges We Address
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Targeted solutions for common speech and language challenges
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {challenges.map((item, idx) => (
              <Card
                key={idx}
                className="group border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 hover:shadow-lg bg-white dark:bg-[#1a1a1a]"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <CheckCircle2 className="w-6 h-6 text-[#2a93cb] dark:text-[#66c6e0] flex-shrink-0 mt-0.5" />
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      {item.challenge}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 ml-9">{item.solution}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
            Ready to Find Your True Voice?
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Start your journey to confident, fluent communication today
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="bg-white text-[#2a93cb] hover:bg-gray-100 px-8 py-6 text-base font-semibold w-full sm:w-auto shadow-lg hover:shadow-xl transition-all">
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
