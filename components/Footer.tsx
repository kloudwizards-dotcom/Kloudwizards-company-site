import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, Globe } from "lucide-react"

const products = [
    { name: "Enterprise Search", href: "/products/enterprise-search" },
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

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-8 md:py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8 md:mb-12">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="flex items-center gap-3 mb-4">
                            <Image src="/Logo-WZ.png" alt="Kloudwizards Logo" width={40} height={40} className="w-15 h-10" />
                            <span className="font-bold text-xl">
                                <span className="text-[#66c6e0]">Kloud</span>
                                <span className="text-white">wizards</span>
                            </span>
                        </Link>
                        <p className="text-sm text-gray-400">
                            Transforming businesses through AI-powered cloud solutions and digital innovation.
                        </p>
                    </div>

                    {/* Products */}
                    <div>
                        <h4 className="font-bold text-white mb-4">Products</h4>
                        <ul className="space-y-2 text-sm">
                            {products.map((product, idx) => (
                                <li key={idx}>
                                    <Link href={product.href} className="hover:text-blue-400 transition-colors">
                                        {product.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Solutions */}
                    <div>
                        <h4 className="font-bold text-white mb-4">Solutions</h4>
                        <ul className="space-y-2 text-sm">
                            {solutions.map((solution, idx) => (
                                <li key={idx}>
                                    <Link href={solution.href} className="hover:text-blue-400 transition-colors">
                                        {solution.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-bold text-white mb-4">Contact</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-2">
                                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-blue-400" />
                                <a href="tel:+919448306455" className="hover:text-blue-400 transition-colors">
                                    +91-9448306455
                                </a>
                            </li>
                            <li className="flex items-start gap-2">
                                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-blue-400" />
                                <a href="mailto:team@ainextstar.com" className="hover:text-blue-400 transition-colors">
                                    team@ainextstar.com
                                </a>
                            </li>
                            <li className="flex items-start gap-2">
                                <Globe className="w-4 h-4 mt-0.5 flex-shrink-0 text-blue-400" />
                                <a
                                    href="https://www.ainextstar.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-blue-400 transition-colors"
                                >
                                    www.ainextstar.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-2 md:pt-4">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-2">
                        <p className="text-sm text-gray-400">© 2025 Kloudwizards. All rights reserved.</p>
                        <div className="flex gap-6">
                            <Link href="/privacy" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                                Privacy Policy
                            </Link>
                            <Link href="/terms" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                                Terms of Service
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
