'use client'
import React from 'react'
import { motion } from 'framer-motion'

interface ImageWithTittleProps {
  images: {
    id: number
    src: string
    title: string
  }[]
}

const buttons = ['All', 'Automation', 'LinkedIn', 'Scraping']

const ImageWithTittle: React.FC<ImageWithTittleProps> = ({ images }) => {
  return (
    <div className="flex flex-col items-center w-full py-10 px-4 sm:px-6 lg:px-8">
      {/* Buttons Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5, ease: 'easeOut' }}
        viewport={{ once: false }}
        className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-5 md:gap-6 lg:gap-[30px] w-full max-w-[1201px] mb-10"
      >
        {buttons.map((text, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center h-[36px] sm:h-[40px] px-[15px] sm:px-[20px] border-gradient-blue text-white hover:bg-[#0075FF] rounded-2xl text-sm sm:text-base transition-all"
          >
            {text}
          </motion.button>
        ))}
      </motion.div>

      {/* Image Grid */}
      <div className="w-full max-w-[1201px]">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-[80px] justify-items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
        >
          {images.map((image) => (
            <motion.div
              key={image.id}
              className="flex flex-col items-start w-full max-w-[365px]"
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
              }}
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            >
              <motion.img
                src={image.src}
                alt={image.title}
                className="w-full h-[180px] sm:h-[191px] object-cover rounded-[10px] mb-4"
                transition={{ duration: 0.3 }}
              />

              <motion.h3
                className="font-inter text-[16px] sm:text-[18px] leading-[120%] text-white text-start w-full"
                transition={{ duration: 0.3 }}
              >
                {image.title}
              </motion.h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default ImageWithTittle
