'use client'
import { motion } from 'framer-motion'
import React from 'react'

interface AccountItem {
  id: number
  number: string
  name: string
  description: string
}

interface GetAccountProps {
  accounts: AccountItem[],
  heading: string
}


const GetAccount: React.FC<GetAccountProps> = ({ accounts , heading })  => {
  return (
    <div className="flex flex-col items-center justify-center my-16 px-4">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ duration: 0.8 }}
        className="font-inter font-medium text-[32px] sm:text-[40px] lg:text-[48px]
                   leading-[130%] text-gradient-white text-center max-w-[814px] mb-10"
      >
        {heading}
      </motion.h1>

      {/* Cards Container */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.8 }}
        className="
          grid 
          grid-cols-1 sm:grid-cols-2 
          gap-x-[70px] gap-y-[40px]
          w-full max-w-[860px] justify-items-center
        "
      >
        {accounts.map((account) => (
          <div
            key={account.id}
            className="
              flex flex-row items-start gap-[20px]
              w-[400px] h-[172px]
              bg-[#1F1F29] border border-[#2a2a35]
              
              pt-[31px] pr-[32px] pb-[31px] pl-[32px]
              transition-all duration-300 hover:-translate-y-1
            "
          >
            {/* Number */}
            <h1
              className="text-[48px] font-bold leading-[100%] text-transparent"
              style={{
                WebkitTextStroke: '1px white',
                color: 'black',
              }}
            >
              {account.number}
            </h1>


            {/* Title + Description */}
            <div className="flex flex-col">
              <h2 className="text-[22px] sm:text-[24px] font-medium leading-[100%] text-white mb-2">
                {account.name}
              </h2>
              <p className="text-[15px] sm:text-[16px] font-normal leading-[150%] text-gray-300">
                {account.description}
              </p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export default GetAccount
