'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import React from 'react'
import ButtonWithLogo from '../frequentUsed/ButtonWithLogo';

function RealAccountsSection() {
  const logos = [
    { src: "/assets/gmail.svg", alt: "Logo 1" },
    { src: "/assets/telegram.svg", alt: "Logo 2" },
    { src: "/assets/whatsapp.svg", alt: "Logo 3" },
  ];

  return (
    <div className="flex flex-col items-center justify-center px-4  text-center text-white">

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ duration: 0.8 }}
        className="font-inter font-medium text-[38px] sm:text-[44px] lg:text-[48px] 
                   leading-[110%] text-gradient-white max-w-[814px] mb-8"
      >
        Why Real LinkedIn Accounts Matter
      </motion.h1>

      {/* Subheading + Border Wrapper */}
      <div className="border-gradient-blue p-[2px] rounded-2xl w-full max-w-[970px]">
        <div className=" rounded-2xl px-6 sm:px-10 py-10">

          {/* Subheading */}
          <motion.h3
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-inter font-normal text-[18px] sm:text-[20px] lg:text-[22px] 
                       text-white/80 max-w-[850px] mx-auto mb-6"
          >
            Don’t compromise on quality. Look for the reliability and authenticity of real LinkedIn profiles
            to ensure sustainable growth and long-term success!
          </motion.h3>

          {/* Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-inter text-[15px] sm:text-[16px] leading-[150%] 
                       text-white/70 max-w-[870px] mx-auto mb-8"
          >
            Whether you are just starting out in your career or an established professional looking for a change,
            having a LinkedIn profile can be a valuable tool for achieving your goals. Our genuine profiles provide
            a solid foundation for building relationships and fostering meaningful connections that lead your business
            toward its goals. <br /><br />
            Ready to elevate your networking strategy? Discuss how TopUzer’s verified LinkedIn accounts can transform
            your outreach efforts. Partner with TopUzer to feel the full potential of your LinkedIn networking and achieve
            exceptional results.
          </motion.p>

          
          <ButtonWithLogo buttonText="Let's Talk" />

        </div>
      </div>

    </div>

  )
}

export default RealAccountsSection
