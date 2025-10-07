"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="w-full py-8 px-4 md:px-8 lg:px-16">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center gap-6 md:gap-10">
          {/* Logo */}
          <Link href="/">
            <motion.div whileHover={{ scale: 1.05 }}
            
              transition={{ type: "spring", stiffness: 400 }} className="flex item-center justify-center">
              <motion.img src={'/assets/logo.svg'} />
              <motion.h1
                className="ms-1 text-3xl md:text-4xl font-bold text-white tracking-tight cursor-pointer"

              >
                Lindefy
              </motion.h1>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <motion.div
            className="hidden lg:flex items-center gap-[58px] px-[48px] py-[18px] rounded-[65px] border-gradient-blue bg-[#0a0a0a]"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <motion.button
                type="button"
                className="flex items-center gap-2 text-white text-lg leading-none hover:text-blue-400 transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                Services
                <motion.div
                  animate={{ rotate: isServicesOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5" />
                </motion.div>
              </motion.button>

              {/* Dropdown */}
              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    className="absolute top-full left-0 mt-4 w-[400px] bg-[#0a0a0a] border-gradient-blue rounded-2xl p-6 z-50"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex flex-col gap-3">
                      <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                        <Link
                          href="/services/rental-accounts"
                          className="block text-white text-lg hover:text-blue-400 transition-colors"
                        >
                          Rental Accounts
                        </Link>
                      </motion.div>
                      <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                        <Link
                          href="/services/recovery-linkedin"
                          className="block text-white text-lg hover:text-blue-400 transition-colors"
                        >
                          Recovery LinkedIn Accounts
                        </Link>
                      </motion.div>
                      <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                        <Link
                          href="/services/consulting"
                          className="block text-white text-lg hover:text-blue-400 transition-colors"
                        >
                          Consulting For Growth
                        </Link>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.div whileHover={{ scale: 1.05 }}>
              <Link
                href="/blog"
                className="text-white text-lg leading-none hover:text-blue-400 transition-colors"
              >
                Blog
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Link
                href="/guides"
                className="text-white text-lg leading-none hover:text-blue-400 transition-colors"
              >
                Our Guides
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Link
                href="/use-cases"
                className="text-white text-lg leading-none hover:text-blue-400 transition-colors"
              >
                Use Cases
              </Link>
            </motion.div>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            type="button"
            className="lg:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            whileTap={{ scale: 0.9 }}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </motion.button>
        </div>

        {/* Right Section - Desktop */}
        <motion.div
          className="hidden lg:flex items-center gap-4 px-[18px] py-[10px] rounded-[65px] border-gradient-blue bg-[#0a0a0a]"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <span className="text-white text-lg leading-none px-4">
            Book a Meet
          </span>
          <Link href="/rent-account">
            <motion.button
              type="button"
              className="bg-[#0075FF] text-white -mr-2 cursor-pointer font-bold text-lg leading-none px-[16px] py-[12px] rounded-[32px] hover:bg-[#0066DD] transition-colors whitespace-nowrap"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Rent Account
            </motion.button>
          </Link>
        </motion.div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="lg:hidden mt-6 p-6 bg-[#0a0a0a] border-gradient-blue rounded-2xl"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col gap-4">
              {/* Services Mobile */}
              <div>
                <motion.button
                  type="button"
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  className="flex items-center justify-between w-full text-white text-base"
                  whileTap={{ scale: 0.98 }}
                >
                  Services
                  <motion.div
                    animate={{ rotate: isServicesOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </motion.button>
                <AnimatePresence>
                  {isServicesOpen && (
                    <motion.div
                      className="mt-2 ml-4 flex flex-col gap-2"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Link href="/services/rental-accounts" className="text-white/70 text-sm">
                        Rental Accounts
                      </Link>
                      <Link href="/services/recovery-linkedin" className="text-white/70 text-sm">
                        Recovery LinkedIn Accounts
                      </Link>
                      <Link href="/services/consulting" className="text-white/70 text-sm">
                        Consulting For Growth
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link href="/blog" className="text-white text-base">
                Blog
              </Link>
              <Link href="/guides" className="text-white text-base">
                Our Guides
              </Link>
              <Link href="/use-cases" className="text-white text-base">
                Use Cases
              </Link>

              {/* Mobile CTA */}
              <motion.div
                className="mt-4 flex flex-col gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <Link href="/book-meet">
                  <motion.button
                    type="button"
                    className="w-full text-white text-base py-3 border-gradient-blue rounded-full bg-[#0a0a0a]"
                    whileTap={{ scale: 0.95 }}
                  >
                    Book a Meet
                  </motion.button>
                </Link>
                <Link href="/rent-account">
                  <motion.button
                    type="button"
                    className="w-full bg-[#0075FF] text-white text-base py-3 rounded-full hover:bg-[#0066DD] transition-colors"
                    whileTap={{ scale: 0.95 }}
                  >
                    Rent Account
                  </motion.button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}