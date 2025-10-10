'use client'
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

function Footer() {
  return (
    <footer className="w-full bg-[#0B0B13] py-16 mt-12 px-6">
      {/* Footer Content */}
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-white">
        {/* Column 1: Services */}
        <div>
          <h1 className="text-gradient-white  text-lg mb-4">
            Services
          </h1>
          <ul className="space-y-2 text-white">
            <li>
              <Link href={"/services/rental-accounts"}>
              Rent LinkedIn Accounts
              </Link>
            </li>
            <li>
              <Link href={"/services/consulting"}>
              Consulting for Growth
              </Link>
            </li>
            <li>
              <Link href={"/services/recovery-linkedin"}>
              Recover LinkedInn
              </Link>
            </li>
           
          </ul>
        </div>

        {/* Column 2: Resources */}
        <div>
          <h1 className="text-gradient-white  text-lg mb-4">
            Resources
          </h1>
          <ul className="space-y-2 text-white">
            <li>
              <Link href={"/blog"}>
              Blog
              </Link>
            </li>
            <li>
              <Link href={"/guides"}>
              Guides
              </Link>
            </li>
            <li>Use Cases</li>
          </ul>
        </div>

        {/* Column 3: Automation Topics */}
        <div>
          <h1 className="text-gradient-white font-semibold text-lg mb-4 opacity-0 select-none">
            Hidden
          </h1>
          <ul className="space-y-2 text-white">
            <li><Link href={"/automation-linkedin"}>
            Automation LinkedIn</Link></li>
            <li>
              <Link href={"/automation-linkedin/tools"}>
              Automation Tools
              </Link>
            </li>
            <li>
              <Link href={"/automation-linkedin/prices"}>
              Automation Prices
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Call-to-Action */}
        <div className="flex flex-col gap-4">
          <motion.div
            className="flex items-center justify-between px-5 py-3 rounded-[65px]  border-gradient-blue bg-[#0a0a0a]"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="text-white text-lg">Book a Meet</span>
            <Link href="/services/rental-accounts">
              <motion.button
                type="button"
                className="bg-[#0075FF] text-white font-bold text-sm px-4 py-2 rounded-full hover:bg-[#0066DD] transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Rent Account
              </motion.button>
            </Link>
          </motion.div>

          <p className="text-center text-white text-sm  leading-snug max-w-[250px]">
            Rent a personalized LinkedIn avatar profile ready for automation and prospecting.
          </p>
        </div>
      </div>

      {/* Footer Bottom Line */}
     <div className="flex items-center justify-between mx-auto max-w-[1200px] mt-10 border-t border-white pt-6 text-[#7A7A7A] text-sm">
  {/* Left Side */}
  <div className="flex gap-6">
    <h1 className="cursor-pointer hover:text-white transition">Privacy Policy</h1>
    <h1 className="cursor-pointer hover:text-white transition">Terms Of Services</h1>
    <h1 className="cursor-pointer hover:text-white transition">Affiliation</h1>
  </div>

  {/* Right Side */}
  <div>
    <h1>© 2025 Linkedfy. All rights reserved.</h1>
  </div>
</div>

    </footer>
  );
}

export default Footer;
