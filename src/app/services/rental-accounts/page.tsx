'use client'
import { motion } from 'framer-motion'
import Image from 'next/image';
import React from 'react'
import RealAccountsSection from '../../../../components/rentalAccounts/RealAccountsSection'
import GetAccount from '../../../../components/frequentUsed/GetAccount'
import AccountsSection from '../../../../components/rentalAccounts/Accounts';
import ButtonWithLogo from '../../../../components/frequentUsed/ButtonWithLogo';
import RentAccountForMarket from '../../../../components/frequentUsed/HeadinWithButton';


function page() {
  const logos = [
    { src: "/assets/gmail.svg", alt: "Logo 1" },
    { src: "/assets/telegram.svg", alt: "Logo 2" },
    { src: "/assets/whatsapp.svg", alt: "Logo 3" },
  ];
  const accountData = [
  { id: 1, number: '01', name: 'Schedule a call', description: 'Book a call to discuss your requirements and discover the ideal solution tailored just for you.' },
  { id: 2, number: '02', name: 'Secure online payment', description: 'We’ll create a customized invoice for your convenience and support you throughout the transaction.' },
  { id: 3, number: '03', name: 'Account integration', description: 'We’ll assist you in seamlessly connecting your accounts and offer you exclusive terms..' },
  { id: 4, number: '04', name: 'Ready to go!', description: 'Once everything is set up, you’ll have full access to your accounts for all your needs and objectives.' },
]
  return (
    <div className='flex flex-col justify-center items-center '>
      <motion.div
        className="w-screen max-w-[1200px] mx-auto flex flex-col items-center justify-center 
             text-center px-4 pt-20 pb-10  text-gradient-white overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <h1 className="font-inter font-bold text-[28px] sm:text-[36px] lg:text-[48px] 
                 tracking-tight max-w-[630px] leading-[110%]">
          Supercharge Your Lead Generation with Our Premium LinkedIn Accounts
        </h1>

        <motion.p
          className="mt-6 font-inter font-normal text-[14px] sm:text-[16px] leading-[22px] 
               max-w-[800px] text-gradient-white opacity-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Experience hassle-free, high-impact outreach with accounts that adhere to
          LinkedIn’s best practices and enhance your marketing strategies.
        </motion.p>
      </motion.div>

      <ButtonWithLogo buttonText="Book a Meeting Now" />
      <AccountsSection />
      <RealAccountsSection />
      <GetAccount accounts={accountData} heading='How do we do this?'/>
      <RentAccountForMarket
  heading="Rent a real LinkedIn account for your outreach marketing"
  buttonText='Book a Meeting Now'
 
/>




    </div>
  )
}

export default page