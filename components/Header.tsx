"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown } from "lucide-react"

const products = [
    { name: "Enterprise Search", href: "/products/enterprisesearch" },
    { name: "Skill Hunter", href: "/products/skill-hunter" },
    { name: "Next Gen Retail", href: "/products/next-gen-retail" },
    { name: "Language and Speech Therapist", href: "/products/language-therapist" },
]

const solutions = [
    { name: "Cloud Migration", href: "/solutions/cloud-migration" },
    { name: "Enterprise Mobile App", href: "/solutions/mobile-app" },
    { name: "Data Analytics and AI", href: "/solutions/data-analytics" },
    { name: "Internet of Things", href: "/solutions/iot" },
]

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3">
                        <Image src="/Logo-WZ.png" alt="Kloudwizards Logo" width={40} height={40} className="w-15 h-10" />
                        <span className="font-bold text-xl">
                            <span className="text-[#66c6e0]">Kloud</span>
                            <span className="text-gray-900">wizards</span>
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-1">
                        <Link
                            href="/"
                            className="px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors text-sm font-medium rounded-lg hover:bg-gray-50"
                        >
                            Home
                        </Link>
                        <Link
                            href="/about"
                            className="px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors text-sm font-medium rounded-lg hover:bg-gray-50"
                        >
                            About Us
                        </Link>

                        {/* Products Dropdown */}
                        <div className="relative group">
                            <button className="px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors text-sm font-medium flex items-center gap-1 rounded-lg hover:bg-gray-50">
                                Products
                                <ChevronDown className="w-4 h-4" />
                            </button>
                            <div className="absolute left-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                                {products.map((product, idx) => (
                                    <Link
                                        key={idx}
                                        href={product.href}
                                        className="block px-4 py-2.5 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors text-sm"
                                    >
                                        {product.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Solutions Dropdown */}
                        <div className="relative group">
                            <button className="px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors text-sm font-medium flex items-center gap-1 rounded-lg hover:bg-gray-50">
                                Solutions
                                <ChevronDown className="w-4 h-4" />
                            </button>
                            <div className="absolute left-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                                {solutions.map((solution, idx) => (
                                    <Link
                                        key={idx}
                                        href={solution.href}
                                        className="block px-4 py-2.5 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors text-sm"
                                    >
                                        {solution.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <Link
                            href="/contact"
                            className="px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors text-sm font-medium rounded-lg hover:bg-gray-50"
                        >
                            Contact Us
                        </Link>
                    </div>

                    {/* CTA Button */}
                    <div className="hidden md:block">
                        <Link href="/contact">
                            <Button className="bg-blue-600 hover:bg-blue-700 text-white">Get Started</Button>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <X className="w-6 h-6 text-gray-900" /> : <Menu className="w-6 h-6 text-gray-900" />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden pb-4 space-y-2">
                        <Link href="/" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg text-sm">
                            Home
                        </Link>
                        <Link href="/about" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg text-sm">
                            About Us
                        </Link>
                        <Link href="/contact" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg text-sm">
                            Contact Us
                        </Link>
                        <Link href="/contact" className="block">
                            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-4">Get Started</Button>
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    )
}
