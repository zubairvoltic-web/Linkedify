'use client'

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

function Services() {
  const logos = [
    { src: "/assets/gmail.svg", alt: "Logo 1" },
    { src: "/assets/telegram.svg", alt: "Logo 2" },
    { src: "/assets/whatsapp.svg", alt: "Logo 3" },
  ];

  const servicesData = [
    {
      text: "Account blocked? We’ve got you covered! If your LinkedIn account has been restricted or blocked, our team is ready to assist you in regaining access quickly and efficiently.",
    },
    {
      text: "Scale your LinkedIn outreach with our verified accounts to keep your brand active and your network growing safely.",
    },
    {
      text: "Get personalized assistance from our support team to recover, maintain, and optimize your LinkedIn presence.",
    },
    {
      text: "Avoid automation risks by using TopUzer’s trusted profiles — keep your real account safe while expanding your business.",
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center mt-16 px-4">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-gradient-white font-inter font-semibold text-[40px] sm:text-[32px] lg:text-[48px] leading-[110%] tracking-[0%] mb-10"
      >
        Services
      </motion.h1>

      {/* Service Boxes */}
      <div className="flex flex-col items-center gap-8 w-full">
        {servicesData.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: index * 0.15,
              duration: 0.8,
              ease: "easeOut",
            }}
            className="border-2 border-gradient-blue bg-[#0B0B1333] rounded-[10px]
              flex flex-col justify-center items-center 
              p-[28px] gap-[10px] w-[90%] max-w-[977px] 
              md:h-auto lg:h-[150px]"
          >
            <p
              className="font-inter font-normal text-[18px] sm:text-[20px] lg:text-[25.6px] 
              leading-[100%] tracking-[0%] text-center text-white max-w-[835px] opacity-100"
            >
              {service.text}
            </p>
          </motion.div>
        ))}
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center justify-center text-center mt-16 px-4"
      >
        <h1 className="font-inter font-bold text-4xl lg:text-6xl tracking-[0%] max-w-[697px] text-gradient-white">
          Try accounts during the trial period and experience the power of our solution firsthand!
        </h1>

        <div className="flex flex-col items-center justify-start gap-1 mt-10">
          <div className="flex items-center justify-center gap-4">
            <div className="flex flex-col justify-center items-center">
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="cursor-pointer text-white text-sm sm:font-bold bg-[#0075FF] font-bold lg:text-base py-3 px-4 rounded-full hover:bg-[#0066DD] transition-colors"
              >
                Book a Meeting Now
              </motion.button>
              <p className="font-inter font-normal text-[12px] leading-[32px] text-[#B9B9B9] w-[161px] h-[22px] flex items-center justify-center">
                We will respond instantly on
              </p>
            </div>

            <div className="flex bg-[#1F1F29] justify-between gap-5 px-4 py-2 rounded-3xl -mt-4">
              {logos.map((logo, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-full bg-[#0B0B13] w-10 h-10 flex align-middle justify-center items-center"
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={24}
                    height={24}
                    className="w-6 h-6"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Services;
