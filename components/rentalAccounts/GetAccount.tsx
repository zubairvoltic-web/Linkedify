'use client'
import { motion } from 'framer-motion'
import React from 'react'

function GetAccount() {
  return (
    <div className='flex flex-col   items-center justify-center   '>
        <motion.h1
         initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ duration: 0.8 }}
        className="font-inter font-medium text-[38px] sm:text-[44px] lg:text-[48px] 
                   leading-[130%] text-gradient-white max-w-[814px] mb-8"
      >
            How to get accounts
        </motion.h1>
        
    </div>
  )
}

export default GetAccount