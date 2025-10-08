'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface ButtonWithLogoProps {
  buttonText: string
}

function ButtonWithLogo({ buttonText }: ButtonWithLogoProps) {
  const logos = [
    { src: "/assets/gmail.svg", alt: "Logo 1" },
    { src: "/assets/telegram.svg", alt: "Logo 2" },
    { src: "/assets/whatsapp.svg", alt: "Logo 3" },
  ];

  return (
    <div className='flex flex-col justify-center items-center relative w-full overflow-hidden'>
      <motion.div
        className="flex flex-col items-center justify-start gap-1"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        <div className="flex items-center justify-center gap-4">
          <div className="flex flex-col justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer text-white text-sm sm:font-bold bg-[#0075FF] font-bold lg:text-base py-3 px-4 rounded-full hover:bg-[#0066DD] transition-colors"
            >
              {buttonText}
            </motion.button>
            <p className="font-inter font-normal text-[12px] leading-[32px] text-[#B9B9B9] w-[161px] h-[22px] flex items-center justify-center">
              We will respond instantly on
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex bg-[#1F1F29] justify-between gap-5 px-4 py-2 rounded-3xl -mt-4"
          >
            {logos.map((logo, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.4 }}
                whileTap={{ scale: 0.95 }}
                className="rounded-full bg-[#0B0B13] w-10 h-10 flex justify-center items-center"
              >
                <Image src={logo.src} alt={logo.alt} width={24} height={24} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default ButtonWithLogo;
