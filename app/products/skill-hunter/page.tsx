"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Timeline } from "@/components/ui/timeline";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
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
  Award,
  CheckCircle2,
} from "lucide-react";

export default function SkillHunterPage() {
  const resumeFeatures = [
    {
      icon: Target,
      title: "ATS Optimization",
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
  ];

  const counselorData = [
    {
      title: "Skill Gap Analysis",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all">
            <TrendingUp className="w-8 h-8 text-[#2a93cb] dark:text-[#66c6e0] mb-3" />
            <h4 className="font-bold text-gray-900 dark:text-white mb-2">Identify Gaps</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              AI analyzes your profile vs target roles
            </p>
          </div>
          <div className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all">
            <BarChart3 className="w-8 h-8 text-[#2a93cb] dark:text-[#66c6e0] mb-3" />
            <h4 className="font-bold text-gray-900 dark:text-white mb-2">Track Progress</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Monitor skill development over time
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Career Pathing",
      content: (
        <div className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all">
          <Map className="w-12 h-12 text-[#2a93cb] dark:text-[#66c6e0] mb-4" />
          <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-lg">
            Personalized Roadmap
          </h4>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Get a step-by-step career development plan based on your goals
          </p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
              <CheckCircle2 className="w-4 h-4 text-[#2a93cb] dark:text-[#66c6e0]" />
              Role-specific learning paths
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
              <CheckCircle2 className="w-4 h-4 text-[#2a93cb] dark:text-[#66c6e0]" />
              Milestone tracking
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "Mock Interviews",
      content: (
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <Mic className="w-12 h-12 text-[#2a93cb] dark:text-[#66c6e0] mb-4" />
          <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-lg">
            AI-Powered Practice
          </h4>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Practice with STAR method feedback
          </p>
          <div className="bg-white dark:bg-[#1a1a1a] rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Sample:</p>
            <p className="text-sm text-gray-700 dark:text-gray-300 italic">
              &quot;Tell me about a time when you faced a tight deadline...&quot;
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Learning Recommendations",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-10 ml-25">
          {["Data Science", "Cloud Computing", "Leadership"].map((course) => (
            <div
              key={course}
              className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all relative z-10"
            >
              <BookOpen className="w-8 h-8 text-[#2a93cb] dark:text-[#66c6e0] mb-3" />
              <h4 className="font-bold text-gray-900 dark:text-white mb-1">{course}</h4>
              <p className="text-xs text-gray-600 dark:text-gray-400">Recommended</p>
            </div>
          ))}
        </div>
      ),
    }
    ,
  ];

  const jobHunterFeatures = [
    {
      icon: Bot,
      title: "Smart Job Matching",
      stat: "5X",
      label: "More relevant job recommendations",
    },
    {
      icon: FileText,
      title: "Auto-Application",
      stat: "10 hrs/week",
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
  ];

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
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a]">
      <Header />

      {/* Hero Section with Darker Animation */}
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
                Samarth - AI-Powered Career Platform
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight text-gray-900 dark:text-white">
                Your{" "}
                <span className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] bg-clip-text text-transparent">
                  AI-Powered Career Partner
                </span>
              </h1>

              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-7 leading-relaxed">
                Intelligently analyzes, evaluates, and matches talent to precise
                role requirements. Stop searching; start hiring capable candidates
                quickly with detailed, insightful reports.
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

            {/* Career Journey Visualization - Light & Dark Mode Compatible */}
            <div className="hidden lg:flex justify-center items-center">
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-3xl blur-3xl"></div>

                {/* Light mode: white background, Dark mode: dark background */}
                <div className="relative bg-white dark:bg-gradient-to-br dark:from-gray-900/90 dark:to-gray-800/95 rounded-2xl p-8 border-2 border-gray-200 dark:border-gray-700/50 shadow-xl dark:shadow-none">
                  <div className="space-y-4">
                    {/* Resume Builder */}
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-700 dark:to-slate-600 rounded-xl p-4 border border-[#2a93cb]/20 dark:border-[#66c6e0]/40 flex items-center gap-3 hover:shadow-md transition-all">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#2a93cb] to-[#66c6e0] rounded-lg flex items-center justify-center shadow-sm">
                        <FileText className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-900 dark:text-white">Resume Builder</div>
                        <div className="text-xs text-gray-600 dark:text-gray-300">ATS-optimized</div>
                      </div>
                    </div>

                    {/* Career Counselor */}
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-700 dark:to-slate-600 rounded-xl p-4 border border-[#2a93cb]/20 dark:border-[#66c6e0]/40 flex items-center gap-3 hover:shadow-md transition-all">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#2a93cb] to-[#66c6e0] rounded-lg flex items-center justify-center shadow-sm">
                        <Map className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-900 dark:text-white">Career Counselor</div>
                        <div className="text-xs text-gray-600 dark:text-gray-300">Personalized guidance</div>
                      </div>
                    </div>

                    {/* AI Job Hunter */}
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-slate-700 dark:to-slate-600 rounded-xl p-4 border border-[#2a93cb]/20 dark:border-[#66c6e0]/40 flex items-center gap-3 hover:shadow-md transition-all">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#2a93cb] to-[#66c6e0] rounded-lg flex items-center justify-center shadow-sm">
                        <Bot className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-900 dark:text-white">AI Job Hunter</div>
                        <div className="text-xs text-gray-600 dark:text-gray-300">Auto-applications</div>
                      </div>
                    </div>

                    {/* Land Your Dream Job */}
                    <div className="bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] rounded-xl p-4 flex items-center gap-3 shadow-md hover:shadow-lg transition-all">
                      <Award className="w-8 h-8 text-white" />
                      <div className="text-sm font-bold text-white">Land Your Dream Job!</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>


          </div>
        </div>
      </section>

      {/* Resume Builder */}
      <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20 dark:from-blue-950/10 dark:to-cyan-950/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Resume Builder
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Create ATS-optimized resumes that get you past the bots and into interviews
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {resumeFeatures.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={idx}
                  className="group border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 hover:shadow-lg bg-white dark:bg-[#1a1a1a]"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                        <Icon className="w-6 h-6 text-[#2a93cb] dark:text-[#66c6e0] group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {feature.label}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Career Counselor - Timeline */}
      <section className="py-14 bg-white dark:bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Career Counselor
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Get personalized guidance to accelerate your career growth
            </p>
          </div>

          <Timeline data={counselorData} />
        </div>
      </section>

      {/* AI Job Hunter */}
      <section className="py-14 bg-gradient-to-br from-blue-50/30 to-cyan-50/20 dark:from-blue-950/10 dark:to-cyan-950/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              AI Job Hunter
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Let AI do the heavy lifting while you focus on preparing for interviews
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {jobHunterFeatures.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={idx}
                  className="group border-2 border-gray-200 dark:border-gray-700 hover:border-[#2a93cb] dark:hover:border-[#66c6e0] transition-all duration-300 hover:shadow-lg bg-white dark:bg-[#1a1a1a] text-center"
                >
                  <CardContent className="p-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#2a93cb]/10 to-[#66c6e0]/10 dark:from-[#2a93cb]/20 dark:to-[#66c6e0]/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:from-[#2a93cb] group-hover:to-[#66c6e0] transition-all">
                      <Icon className="w-7 h-7 text-[#2a93cb] dark:text-[#66c6e0] group-hover:text-white transition-colors" />
                    </div>
                    {feature.stat && (
                      <div className="text-3xl font-bold text-[#2a93cb] dark:text-[#66c6e0] mb-2">
                        {feature.stat}
                      </div>
                    )}
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {feature.label}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-14 bg-white dark:bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Success Metrics
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Real results from real job seekers who used Samarth
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {successMetrics.map((metric, idx) => {
              const Icon = metric.icon;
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
                      {metric.stat}
                    </div>
                    <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {metric.label}
                    </p>
                  </div>

                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[98%] h-1 overflow-hidden rounded-full">
                    <div className="h-full bg-gradient-to-r from-[#2a93cb] to-[#66c6e0] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>
              );
            })}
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
            Ready to Accelerate Your Career?
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who have landed their dream jobs with Samarth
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
