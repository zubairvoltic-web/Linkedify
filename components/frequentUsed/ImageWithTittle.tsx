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
    <div className="flex flex-col items-center w-full py-10">
      {/* Buttons Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5, ease: 'easeOut' }}
        viewport={{ once: false }}
        className="flex flex-wrap items-center justify-start gap-[30px] w-full max-w-[1201px] mb-10"
      >
        {buttons.map((text, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center h-[30px] px-[15px] border-gradient-blue text-white hover:bg-[#0075FF] rounded-2xl text-sm transition-all"
          >
            {text}
          </motion.button>
        ))}
      </motion.div>

      {/* Image Grid */}
      <div className="w-[1201px]">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[80px] justify-items-center"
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
              className="flex flex-col items-start w-[365px]"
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
                className="w-[365px] h-[191px] object-cover rounded-[10px] mb-4"
                transition={{ duration: 0.3 }}
              />

              <motion.h3
                className="font-inter text-[18px] leading-[110%] text-white text-start p-1 w-[348px]"
                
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
