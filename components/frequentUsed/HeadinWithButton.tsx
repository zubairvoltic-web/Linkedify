'use client'
import React from 'react'
import { motion } from 'framer-motion'
import ButtonWithLogo from './ButtonWithLogo'

interface RentAccountForMarketProps {
  heading: string
  paragraph?: string
  buttonText?: string // optional
}

const RentAccountForMarket: React.FC<RentAccountForMarketProps> = ({
  heading,
  paragraph,
  buttonText,
}) => {
  return (
    <div className="flex flex-col justify-center items-center mx-auto gap-[25px] w-full max-w-[1033px] h-auto text-center px-4">
      
      {/* Animated Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="font-inter font-bold text-[36px] sm:text-[48px] lg:text-[64px]
                   leading-[85px] text-gradient-white text-center max-w-[1033px]"
      >
        {heading}
      </motion.h1>

      {/* Conditional Paragraph */}
      {paragraph && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-inter font-normal text-[16px] sm:text-[18px] text-[#B9B9B9]
                     leading-[150%] text-center max-w-[900px]"
        >
          {paragraph}
        </motion.p>
      )}

      {/* Conditional Button */}
      {buttonText && <ButtonWithLogo buttonText={buttonText} />}
    </div>
  )
}

export default RentAccountForMarket
