"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { ThemeToggle } from "@/components/theme-toggle";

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

  const handleNavClick = () => {
    setIsOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-[#0a0a0a] border-b border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 md:gap-3 flex-shrink-0">
            <Image
              src="/Logo-WZ.png"
              alt="Kloudwizards Logo"
              width={40}
              height={40}
              className="w-8 h-8 sm:w-10 sm:h-10"
            />
            <span className="font-bold text-lg sm:text-xl">
              <span className="text-[#66c6e0]">Kloud</span>
              <span className="text-gray-900 dark:text-white">wizards</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <div className="relative group">
              <button className="text-gray-700 dark:text-gray-300 hover:text-[#2a93cb] dark:hover:text-[#66c6e0] font-medium transition-colors flex items-center gap-1 py-2">
                Products
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                {products.map((product) => (
                  <Link
                    key={product.href}
                    href={product.href}
                    className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 hover:text-[#2a93cb] dark:hover:text-[#66c6e0] transition-colors"
                  >
                    {product.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="relative group">
              <button className="text-gray-700 dark:text-gray-300 hover:text-[#2a93cb] dark:hover:text-[#66c6e0] font-medium transition-colors flex items-center gap-1 py-2">
                Solutions
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                {solutions.map((solution) => (
                  <Link
                    key={solution.href}
                    href={solution.href}
                    className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 hover:text-[#2a93cb] dark:hover:text-[#66c6e0] transition-colors"
                  >
                    {solution.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/contact"
              className="text-gray-700 dark:text-gray-300 hover:text-[#2a93cb] dark:hover:text-[#66c6e0] font-medium transition-colors py-2"
            >
              Contact Us
            </Link>
          </nav>

          {/* Desktop Right Section */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <Link href="/contact">
              <Button className="bg-[#2a93cb] hover:bg-[#2a93cb]/90 text-white dark:bg-[#66c6e0] dark:hover:bg-[#66c6e0]/90 dark:text-gray-900 whitespace-nowrap">
                Contact Us
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-700 dark:text-gray-300 hover:text-[#2a93cb] dark:hover:text-[#66c6e0] active:bg-gray-100 dark:active:bg-gray-800 rounded-md transition-colors"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-200 dark:border-gray-800">
            {/* Products Dropdown */}
            <div className="py-2">
              <button
                onClick={() =>
                  setOpenDropdown(
                    openDropdown === "products" ? null : "products"
                  )
                }
                className="w-full text-left px-4 py-3 font-semibold text-gray-900 dark:text-gray-100 flex items-center justify-between hover:bg-blue-50 dark:hover:bg-gray-800 active:bg-blue-100 dark:active:bg-gray-700 rounded-md transition-colors"
              >
                Products
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${openDropdown === "products" ? "rotate-180" : ""
                    }`}
                />
              </button>
              {openDropdown === "products" && (
                <div className="bg-gray-50 dark:bg-gray-900/30 rounded-md mt-1">
                  {products.map((product) => (
                    <Link
                      key={product.href}
                      href={product.href}
                      className="block px-6 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 hover:text-[#2a93cb] dark:hover:text-[#66c6e0] active:bg-blue-100 dark:active:bg-gray-700 transition-colors"
                      onClick={handleNavClick}
                    >
                      {product.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Solutions Dropdown */}
            <div className="py-2">
              <button
                onClick={() =>
                  setOpenDropdown(
                    openDropdown === "solutions" ? null : "solutions"
                  )
                }
                className="w-full text-left px-4 py-3 font-semibold text-gray-900 dark:text-gray-100 flex items-center justify-between hover:bg-blue-50 dark:hover:bg-gray-800 active:bg-blue-100 dark:active:bg-gray-700 rounded-md transition-colors"
              >
                Solutions
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${openDropdown === "solutions" ? "rotate-180" : ""
                    }`}
                />
              </button>
              {openDropdown === "solutions" && (
                <div className="bg-gray-50 dark:bg-gray-900/30 rounded-md mt-1">
                  {solutions.map((solution) => (
                    <Link
                      key={solution.href}
                      href={solution.href}
                      className="block px-6 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 hover:text-[#2a93cb] dark:hover:text-[#66c6e0] active:bg-blue-100 dark:active:bg-gray-700 transition-colors"
                      onClick={handleNavClick}
                    >
                      {solution.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Contact Link */}
            <Link
              href="/contact"
              className="block px-4 py-3 text-gray-700 dark:text-gray-300 hover:text-[#2a93cb] dark:hover:text-[#66c6e0] font-medium rounded-md hover:bg-blue-50 dark:hover:bg-gray-800 active:bg-blue-100 dark:active:bg-gray-700 transition-colors"
              onClick={handleNavClick}
            >
              Contact Us
            </Link>

            {/* Mobile Contact Button */}
            <div className="px-4 py-3 flex gap-2">
              <Link
                href="/contact"
                className="flex-1"
                onClick={handleNavClick}
              >
                <Button className="w-full bg-[#2a93cb] hover:bg-[#2a93cb]/90 text-white dark:bg-[#66c6e0] dark:hover:bg-[#66c6e0]/90 dark:text-gray-900">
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
