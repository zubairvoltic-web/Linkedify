'use client'
import { motion } from 'framer-motion'
import React from 'react'

function BoxProfile() {
  return (
    
        <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="flex flex-col sm:flex-row items-center justify-around w-full max-w-[962px] h-auto sm:h-[102px] mx-auto border-gradient-blue rounded-2xl py-6 sm:py-0"
      >
        
        <motion.h1
          className="font-inter font-semibold text-[28px] sm:text-[22px] md:text-[26px] 
                     leading-[31px] text-gradient-white text-center sm:text-left max-w-[294px]"
        >
          Unlock LinkedIn Profiles
        </motion.h1>

        {/* Price Info */}
        <motion.div className="flex flex-col items-center justify-center w-[90px] h-[60px]">
          <p className="font-inter font-normal text-[10px] leading-[100%] text-white">
            Price per account
          </p>
          <p className="font-inter font-bold text-[38px] leading-[100%] text-[#0075FF] text-center">
            80$
          </p>
        </motion.div>

        {/* Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="bg-[#0075FF] text-white font-inter font-bold text-[16px] leading-[100%]
                     px-[10px] py-[8px] rounded-[32px] w-[207px] h-[39px] flex items-center justify-center 
                     hover:bg-[#0066DD] transition-colors"
        >
          Order Your Unlocking
        </motion.button>
      </motion.div>

    
  )
}

export default BoxProfile