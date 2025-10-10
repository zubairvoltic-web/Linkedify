'use client'
import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import Image from 'next/image'

interface FAQ {
  question: string
  answer: string
}

interface FaqsProps {
  heading: string
  faqs: FAQ[]
  autoOpenFirst?: boolean
  showBadge?: boolean
  badgeText?: string
}

export default function Faqs({ 
  heading, 
  faqs, 
  autoOpenFirst = true,
  showBadge = false,
  badgeText = "FAQ's"
}: FaqsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [hasOpened, setHasOpened] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  // Auto-open first FAQ when component comes into view
  useEffect(() => {
    if (!autoOpenFirst) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasOpened) {
            setTimeout(() => {
              setOpenIndex(0)
              setHasOpened(true)
            }, 300)
          }
        })
      },
      {
        threshold: 0.5
      }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current)
    }
  }, [hasOpened, autoOpenFirst])

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <motion.div
      ref={sectionRef}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex flex-col items-center w-full px-4 py-10"
    >
      {/* Optional FAQ Badge */}
      {showBadge && (
        <motion.div 
          className="flex justify-center mb-[10px]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          
        </motion.div>
      )}

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8 }}
        className="font-inter font-medium text-[28px] sm:text-[36px] lg:text-[48px]
                   leading-[130%] text-gradient-white text-center max-w-[814px]"
      >
        {heading}
      </motion.h1>

      {/* FAQs */}
      <LayoutGroup>
        <div className="mt-8 flex flex-col gap-4 w-full max-w-[1016px] items-center justify-center">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, delay: 0.1 * index }}
              layout
              onClick={() => toggleFAQ(index)}
              className={`w-full bg-[#1F1F29] rounded-[9px] overflow-hidden cursor-pointer transition-all duration-300 ${
                openIndex === index ? '' : ''
              }`}
            >
              {/* Question */}
              <div className="flex justify-between items-center px-[46px] py-[14px]">
                <p className="text-white font-semibold text-[18px] sm:text-[20px]">
                  {faq.question}
                </p>
                <motion.div
                  animate={{ rotate: openIndex === index ? 45 : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className='bg-[#1B2028] rounded-full p-2'
                >
                  <Image
                    src="/images/+.svg"
                    alt="toggle"
                    width={24}
                    height={24}
                    className="cursor-pointer"
                  />
                </motion.div>
              </div>

              {/* Answer */}
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    key={`answer-${index}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ 
                      height: "auto", 
                      opacity: 1,
                      transition: {
                        height: { duration: 0.4, ease: "easeOut" },
                        opacity: { duration: 0.3, delay: 0.1 }
                      }
                    }}
                    exit={{ 
                      height: 0, 
                      opacity: 0,
                      transition: {
                        height: { duration: 0.3, ease: "easeIn" },
                        opacity: { duration: 0.2 }
                      }
                    }}
                    className="overflow-hidden"
                  >
                    <div className="px-[46px] pb-[14px]">
                      <p className="text-[#CBD5E1] text-[16px] leading-[150%] text-start">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </LayoutGroup>
    </motion.div>
  )
}
