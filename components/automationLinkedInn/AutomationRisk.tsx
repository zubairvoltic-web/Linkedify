/* eslint-disable react/no-unescaped-entities */

'use client'
import { motion } from 'framer-motion'
import React from 'react'

function AutomationRisk() {
  const riskPoints = [
    {
      title: 'Risk of non-personalization:',
      description:
        'Generic automated messages can reduce engagement. With TopUzer, you can segment your LinkedIn contacts effectively, ensuring each message feels personalized and relevant.',
    },
    {
      title: 'Negative perception:',
      description:
        "Impersonal or intrusive automated messages can harm your brand or profile's image. It's crucial to keep communication authentic and considerate, which our team can guide you in achieving.",
    },
    {
      title: 'LinkedIn limitations/quotas:',
      description:
        "LinkedIn restricts automation to maintain genuine interactions. Misusing these tools can result in penalties or account suspensions. MirrorProfiles tools help you operate within LinkedIn's rules, minimizing risk.",
    },
  ]

  return (
    <div className="flex flex-col gap-[70px] items-center justify-center text-center mb-12 px-4">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ duration: 0.8 }}
        className="font-inter font-medium text-[28px] sm:text-[36px] lg:text-[48px]
                   leading-[130%] text-gradient-white text-center max-w-[814px]"
      >
        The risks of automation LinkedIn if it is poorly controlled
      </motion.h1>

      {/* Top risk tags */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ duration: 0.8 }}
        className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 lg:gap-[40px] max-w-[900px]"
      >
        <p className="flex items-center justify-center text-white border-gradient-blue px-5 py-2 rounded-xl text-sm sm:text-base">
          Banning your LinkedIn account
        </p>
        <p className="flex items-center justify-center text-white border-gradient-blue px-5 py-2 rounded-xl text-sm sm:text-base">
          Impact on your brand image
        </p>
        <p className="flex items-center justify-center text-white border-gradient-blue px-5 py-2 rounded-xl text-sm sm:text-base">
          Loss of automation control
        </p>
      </motion.div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col justify-center items-start w-full max-w-[990px] bg-[#1F1F29] rounded-xl -mt-10 
                   p-6 sm:p-6 lg:p-10 text-left text-[#D1D1D1]"
      >
        <p className="text-[14px] sm:text-[16px] leading-[170%] font-inter mb-6">
          LinkedIn automation offers numerous advantages, but when mishandled, the risks can be significant. Automation
          can accelerate sales growth, but it can also harm your results if not done correctly. To avoid these pitfalls,
          TopUzer's LinkedIn account rental services provide a safe way to automate your prospecting without putting
          your personal account at risk. With multiple rented accounts, you can scale your outreach efforts and stop
          automation at any time to stay in control. It's important to note that LinkedIn automation violates the
          platform's terms of service. All third-party automation tools available today are technically prohibited,
          which makes their use risky. To mitigate this, you can consult TopUzer’s experts, who are well-versed in safe
          automation strategies. While automating messages can enhance efficiency, there are drawbacks to consider in
          order to maintain professionalism and authenticity:
        </p>

        {/* Dot Points */}
        <ul className="list-disc list-inside space-y-4 text-[14px] sm:text-[16px] leading-[160%] font-inter text-[#D1D1D1]">
          {riskPoints.map((point, i) => (
            <li key={i}>
              <strong className="text-white">{point.title}</strong> {point.description}
            </li>
          ))}
        </ul>

        <p className="text-[14px] sm:text-[16px] leading-[170%] font-inter mt-6 max-w-[970px]">
          LinkedIn is constantly improving its detection system for automation, so careful management is essential.
          MirrorProfiles ensures the safety of the LinkedIn accounts you rent, so you can focus on optimizing your
          prospecting campaigns. By effectively automating your sales funnel—from prospect generation to conversion—you
          can help your sales team achieve their ultimate goal: acquiring new customers.
        </p>
      </motion.div>
    </div>
  )
}

export default AutomationRisk
