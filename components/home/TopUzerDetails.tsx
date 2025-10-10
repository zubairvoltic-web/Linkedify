'use client'

import React from "react";
import { motion } from "framer-motion";

function TopUzerDetails() {
  const cardData = [
    {
      title: "Lead Generation Agency",
      subtitle: "TopUzer allows agencies to focus on the performance of their campaigns:",
      points: [
        {
          label: "More Customers:",
          description:
            "Lead generation directly feeds your sales funnel with potential customers interested in your products or services, leading to increased sales.",
        },
        {
          label: "Higher Revenue:",
          description:
            "By attracting more leads and converting them into paying customers, businesses can significantly boost their overall revenue.",
        },
        {
          label: "More Customers:",
          description:
            "Lead generation directly feeds your sales funnel with potential customers interested in your products or services, leading to increased sales.",
        },
      ],
    },
    {
      title: "B2B & B2C Companies",
      subtitle: "TopUzer allows agencies to focus on the performance of their campaigns:",
      points: [
        {
          label: "More Customers:",
          description:
            "Lead generation directly feeds your sales funnel with potential customers interested in your products or services, leading to increased sales.",
        },
        {
          label: "Higher Revenue:",
          description:
            "By attracting more leads and converting them into paying customers, businesses can significantly boost their overall revenue.",
        },
        {
          label: "More Customers:",
          description:
            "Lead generation directly feeds your sales funnel with potential customers interested in your products or services, leading to increased sales.",
        },
      ],
    },
    {
      title: "Marketing ",
      subtitle: "TopUzer helps agencies deliver better results:",
      points: [
        {
          label: "More Customers:",
          description:
            "Lead generation directly feeds your sales funnel with potential customers interested in your products or services, leading to increased sales.",
        },
        {
          label: "Higher Revenue:",
          description:
            "By attracting more leads and converting them into paying customers, businesses can significantly boost their overall revenue.",
        },
        {
          label: "More Customers:",
          description:
            "Lead generation directly feeds your sales funnel with potential customers interested in your products or services, leading to increased sales.",
        },
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-4 flex flex-col justify-center items-center gap-10 py-16">
      {/* Heading */}
      {/* <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex justify-center"
      >
        <p className="font-inter font-medium text-[24px] sm:text-[32px] lg:text-[48px] leading-[110%] text-center text-gradient-white opacity-100 mb-8 sm:mb-12">
          What kind of companies use TopUzer in everyday life?
        </p>
      </motion.div> */}
      <motion.h1
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8 }}
              className="font-inter font-medium text-[28px] sm:text-[36px] lg:text-[48px]
                         leading-[130%] text-gradient-white text-center max-w-[814px]"
            >
              What kind of companies use TopUzer in everyday life?
            </motion.h1>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full">
        
        {cardData.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease:"easeOut"   }}
            
            className="group flex flex-col bg-[#0B0B1333] text-white border-gradient-blue rounded-2xl p-6 transition-all duration-300 hover:bg-[#0075FF]"
          >
            <h1 className="text-center text-xl sm:text-2xl font-bold mb-3 transition-all border-gradient-blue duration-300 group-hover:text-[#0075FF] group-hover:bg-white inline-block px-0 py-1 rounded-full">
              {card.title}
            </h1>

            <h3 className="text-base sm:text-lg font-semibold mb-4">
              {card.subtitle}
            </h3>

            <ul className="list-disc list-inside text-sm mb-6 space-y-2">
              {card.points.map((point, index) => (
                <li key={index}>
                  <span className="font-semibold">{point.label}</span>{" "}
                  {point.description}
                </li>
              ))}
            </ul>

            <button className="font-bold mt-auto border-gradient-blue text-white bg-[#0B0B1333] rounded-full px-4 py-2 w-full sm:w-1/2 self-start transition-all duration-300 group-hover:bg-white group-hover:text-[#0075FF]">
              Rent Account
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default TopUzerDetails;
