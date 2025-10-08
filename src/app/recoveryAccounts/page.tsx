'use client'
import React from 'react'
import { motion } from 'framer-motion'
import HeadinWithButton from '../../../components/frequentUsed/HeadinWithButton'
import GetAccount from '../../../components/rentalAccounts/GetAccount'
import Carosal from '../../../components/recoveryAccountsComp/carosal'

function Page() {
  const accountData = [
    { id: 1, number: '01', name: 'Schedule a call', description: 'Book a call to discuss your requirements and discover the ideal solution tailored just for you.' },
    { id: 2, number: '02', name: 'Secure online payment', description: 'We’ll create a customized invoice for your convenience and support you throughout the transaction.' },
    { id: 3, number: '03', name: 'Account integration', description: 'We’ll assist you in seamlessly connecting your accounts and offer you exclusive terms.' },
    { id: 4, number: '04', name: 'Ready to go!', description: 'Once everything is set up, you’ll have full access to your accounts for all your needs and objectives.' },
    { id: 5, number: '05', name: 'Ongoing Support', description: 'Our team is here to provide continuous support and assistance to ensure your accounts remain in optimal condition.' },
  ]

  return (
    <div className="flex flex-col gap-[100px] items-center justify-center text-center px-4">
      
      {/* Top Heading Section */}
      <HeadinWithButton
        heading="LinkedIn Marketing & Strategy Consulting"
        paragraph="Over a 3-month intensive program, our expert team will help streamline your LinkedIn marketing strategy. We’ll manage up to 10 LinkedIn accounts, implement 10 custom automation workflows, provide 7 weekly consulting hours, and offer 24/7 dedicated support. Leverage our knowledge to drive meaningful sales growth on LinkedIn."
        buttonText="Order Unlocking"
      />

      {/* Price Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="flex flex-col sm:flex-row items-center justify-around w-full max-w-[962px] h-auto sm:h-[102px] mx-auto border-gradient-blue rounded-2xl py-6 sm:py-0"
      >
        {/* Left Title */}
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
      <Carosal/>

      {/* How We Do This Section */}
      <GetAccount accounts={accountData} heading="How do we do this?" />

      {/* Final CTA Section */}
      <HeadinWithButton
        heading="Ready to supercharge your LinkedIn marketing?"
        paragraph="Get in touch with TopUzer today and start driving more leads and sales. Our expert team is here to support you every step of the way, ensuring a smooth and successful execution of your LinkedIn outreach campaigns. Don’t wait to turn your LinkedIn profile into a growth engine. Contact us now, and let's achieve success together!"
        buttonText="Book a Meeting Now"
      />
    </div>
  )
}

export default Page
