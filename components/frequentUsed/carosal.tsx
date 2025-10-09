'use client'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Testimonial {
  id: number
  name: string
  city: string
  image: string
  quote: string
}

interface CarosalProps {
  heading: string
  paragraph: string
  testimonials: Testimonial[]
}

const Carosal: React.FC<CarosalProps> = ({ heading, paragraph, testimonials }) => {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <div
      className="
        relative 
        w-full max-w-[890px] 
        h-auto sm:h-[339px] 
        mx-auto my-10 
        flex flex-col items-center justify-center text-center
        px-4 sm:px-0
      "
    >
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="
          font-inter font-bold 
          text-[24px] sm:text-[32px] md:text-[38px] 
          leading-[120%] sm:leading-[100%] 
          text-gradient-white text-center 
          w-full sm:w-[459px] mb-4
        "
      >
        {heading}
      </motion.h1>

      {/* Paragraph */}
      <p
        className="
          font-inter font-normal 
          text-[14px] sm:text-[16px] 
          leading-[150%] sm:leading-[100%] 
          text-gradient-white 
          w-full sm:w-[737px] mb-6
        "
      >
        {paragraph}
      </p>

      {/* Testimonial */}
      <AnimatePresence mode="wait">
        <motion.div
          key={testimonials[current].id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center px-2 sm:px-0"
        >
          <p
            className="
              font-inter font-normal 
              text-[14px] sm:text-[16px] 
              leading-[150%] sm:leading-[100%] 
              text-gray-300 
              w-full sm:w-[737px] mb-6
            "
          >
            {testimonials[current].quote}
          </p>

          <div className="flex flex-col items-center justify-center">
            <img
              src={testimonials[current].image}
              alt={testimonials[current].name}
              className="w-[80px] sm:w-[102px] h-[80px] sm:h-[102px] rounded-full object-cover mb-3 border border-[#2a2a35]"
            />
            <h3 className="font-inter font-semibold text-[14px] sm:text-[16px] text-white leading-[100%]">
              {testimonials[current].name}
            </h3>
            <p className="font-inter font-normal text-[12px] sm:text-[14px] text-gradient-white leading-[100%]">
              {testimonials[current].city}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <div
        className="
          absolute top-1/2 left-0 right-0 
          flex justify-between items-center 
          px-2 sm:px-4 
          lg:-translate-y-1/2
          sm:-translate-y-[50%]
        "
      >
        <button
          onClick={prev}
          className="w-8 sm:w-10 h-8 sm:h-10 rounded-full border-gradient-blue cursor-pointer flex items-center justify-center transition"
        >
          <ChevronLeft size={20} className="sm:size-[30px]" color="#0075FF" />
        </button>
        <button
          onClick={next}
          className="w-8 sm:w-10 h-8 sm:h-10 rounded-full border-gradient-blue cursor-pointer flex items-center justify-center transition"
        >
          <ChevronRight size={20} className="sm:size-[30px]" color="#0075FF" />
        </button>
      </div>

      {/* Dots */}
      <div className="flex gap-2 mt-5">
        {testimonials.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-all ${
              current === index ? 'bg-[#0075FF] w-4' : 'bg-gray-500'
            }`}
          ></div>
        ))}
      </div>
    </div>
  )
}

export default Carosal
