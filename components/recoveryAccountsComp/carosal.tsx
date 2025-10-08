'use client'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Nayoka',
    city: 'San Franciscoy| USA',
    image: 'https://i.pravatar.cc/104?img=1',
    quote:
      'We arranged 40 meetings from LinkedIn during the first 2 months — this is really good for us. We have already closed 2 mobile app development deals.',
  },
  {
    id: 2,
    name: 'Arjun Patel',
    city: 'Toronto| Canada',
    image: 'https://i.pravatar.cc/104?img=1',
    quote:
      'TopUzer restored our suspended accounts in record time. The outreach campaigns are running smoothly again.',
  },
  {
    id: 3,
    name: 'Emily Zhang',
    city: 'London| UK',
    image: 'https://i.pravatar.cc/104?img=1',
    quote:
      'Excellent service and support! Our team’s LinkedIn performance improved drastically after restoration.',
  },
  {
    id: 4,
    name: 'Emily Zhang',
    city: 'London| UK',
    image: 'https://i.pravatar.cc/104?img=1',
    quote:
      'Excellent service and support! Our team’s LinkedIn performance improved drastically after restoration.',
  },
  {
    id: 5,
    name: 'Emily Zhang',
    city: 'London| UK',
    image: 'https://i.pravatar.cc/104?img=1',
    quote:
      'Excellent service and support! Our team’s LinkedIn performance improved drastically after restoration.',
  },
  {
    id: 6,
    name: 'Emily Zhang',
    city: 'London| UK',
    image: 'https://i.pravatar.cc/104?img=1',
    quote:
      'Excellent service and support! Our team’s LinkedIn performance improved drastically after restoration.',
  },
  {
    id: 7,
    name: 'Emily Zhang',
    city: 'London| UK',
    image: 'https://i.pravatar.cc/104?img=1',
    quote:
      'Excellent service and support! Our team’s LinkedIn performance improved drastically after restoration.',
  },
]

function Carosal() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <div className="relative w-[890px] h-[339px] mx-auto my-10 flex flex-col items-center justify-center text-center">
      
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-inter font-bold text-[38px] leading-[100%] text-gradient-white text-center w-[459px] mb-4"
      >
        Clients Whose Accounts <br /> We Have Restored
      </motion.h1>

      {/* Testimonial Quote */}
      <AnimatePresence mode="wait">
        <motion.div
          key={testimonials[current].id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center"
        >
          <p className="font-inter font-normal text-[16px] leading-[100%] text-gray-300 w-[737px] mb-6">
            {testimonials[current].quote}
          </p>

          {/* Profile */}
          <div className="flex flex-col items-center justify-center">
            <img
              src={testimonials[current].image}
              alt={testimonials[current].name}
              className="w-[102px] h-[102px] rounded-full object-cover mb-3 border border-[#2a2a35]"
            />
            <h3 className="font-inter font-semibold text-[16px] text-white leading-[100%]">
              {testimonials[current].name}
            </h3>
            <p className="font-inter font-normal text-[14px] text-white leading-[100%]">
              {testimonials[current].city}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <div className="absolute top-1/2 left-0 right-0 flex justify-between px-2 -translate-y-1/2">
        <button
          onClick={prev}
          className="w-10 h-10 rounded-full border-gradient-blue hover:bg-white flex items-center justify-center transition"
        >
          <ChevronLeft size={30} color="#0075FF" />
        </button>
        <button
          onClick={next}
          className="w-10 h-10 rounded-full  border-gradient-blue  flex items-center justify-center transition"
        >
          <ChevronRight size={30} color="#0075FF" />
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
