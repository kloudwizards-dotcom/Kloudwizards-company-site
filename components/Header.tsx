"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const products = [
    { name: "Enterprise Search", href: "/products/enterprise-search" },
    { name: "Skill Hunter", href: "/products/skill-hunter" },
    { name: "Next Gen Retail", href: "/products/next-gen-retail" },
    { name: "Language Therapist", href: "/products/language-therapist" },
  ];

  const solutions = [
    { name: "Cloud Migration", href: "/solutions/cloud-migration" },
    { name: "Enterprise Mobile App", href: "/solutions/mobile-app" },
    { name: "Data Analytics & AI", href: "/solutions/data-analytics" },
    { name: "Internet of Things", href: "/solutions/iot" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/Logo-WZ.png"
              alt="Kloudwizards Logo"
              width={40}
              height={40}
              className="w-15 h-10"
            />
            <span className="font-bold text-xl">
              <span className="text-[#66c6e0]">Kloud</span>
              <span className="text-gray-900">wizards</span>
            </span>
          </Link>
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <div className="relative group">
              <button className="text-gray-700 hover:text-[#2a93cb] font-medium transition-colors flex items-center gap-1">
                Products
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                {products.map((product) => (
                  <Link
                    key={product.href}
                    href={product.href}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#2a93cb]"
                  >
                    {product.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="relative group">
              <button className="text-gray-700 hover:text-[#2a93cb] font-medium transition-colors flex items-center gap-1">
                Solutions
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                {solutions.map((solution) => (
                  <Link
                    key={solution.href}
                    href={solution.href}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#2a93cb]"
                  >
                    {solution.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/contact"
              className="text-gray-700 hover:text-[#2a93cb] font-medium transition-colors"
            >
              Contact Us
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/contact">
              <Button className="bg-[#2a93cb] hover:bg-[#2a93cb]/90 text-white">
                Contact Us
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-[#2a93cb]"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-200">
            <div className="py-2">
              <button
                onClick={() =>
                  setOpenDropdown(
                    openDropdown === "products" ? null : "products"
                  )
                }
                className="w-full text-left px-4 py-2 font-semibold text-gray-900 flex items-center justify-between hover:bg-blue-50"
              >
                Products
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openDropdown === "products" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openDropdown === "products" && (
                <>
                  {products.map((product) => (
                    <Link
                      key={product.href}
                      href={product.href}
                      className="block px-6 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#2a93cb]"
                      onClick={() => setIsOpen(false)}
                    >
                      {product.name}
                    </Link>
                  ))}
                </>
              )}
            </div>
            <div className="py-2">
              <button
                onClick={() =>
                  setOpenDropdown(
                    openDropdown === "solutions" ? null : "solutions"
                  )
                }
                className="w-full text-left px-4 py-2 font-semibold text-gray-900 flex items-center justify-between hover:bg-blue-50"
              >
                Solutions
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openDropdown === "solutions" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openDropdown === "solutions" && (
                <>
                  {solutions.map((solution) => (
                    <Link
                      key={solution.href}
                      href={solution.href}
                      className="block px-6 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#2a93cb]"
                      onClick={() => setIsOpen(false)}
                    >
                      {solution.name}
                    </Link>
                  ))}
                </>
              )}
            </div>
            <Link
              href="/contact"
              className="block px-4 py-2 text-gray-700 hover:text-[#2a93cb] font-medium"
              onClick={() => setIsOpen(false)}
            >
              Contact Us
            </Link>
            <div className="px-4 py-3 flex gap-2">
              <Link
                href="/contact"
                className="flex-1"
                onClick={() => setIsOpen(false)}
              >
                <Button className="w-full bg-[#2a93cb] hover:bg-[#2a93cb]/90 text-white">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
