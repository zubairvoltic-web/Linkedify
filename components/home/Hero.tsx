
"use client";
import Image from "next/image";
import React from "react";
import { IoLogoWhatsapp } from "react-icons/io";
import { useState } from "react";

function Hero() {

  const logos = [
    { src: "/assets/gmail.svg", alt: "Logo 1" },
    { src: "/assets/telegram.svg", alt: "Logo 2" },
    { src: "/assets/whatsapp.svg", alt: "Logo 3" },
  ]

  const [selectedIndex, setSelectedIndex] = useState(0);

  const features = [
    {
      text: "Scale up your outreach by leveraging automation tools",
      heading: "Avoid having your pekdjsahkjfhskjfhkshfdkjshdkfjsdkjf  by renting a TopUzer profile",
      paragraph: "By automating yourn account, you run the risk of having your account banned. Don’t risk losing your connections, former colleagues and prospects. With TopUzer, take advantage of an account dedicated to prospecting, without the risks"
    },
    {
      text: "Safeguard your LinkedIn account by dsusing secure practices",
       heading: "Avoid havindg your personal Linkedin account restricted by renting a TopUzer profile",
      paragraph: "By automating your own account, you fsdfgsdfgfdgfgh    the risk of having your account banned. Don’t risk losing your connections, former colleagues and prospects. With TopUzer, take advantage of an account dedicated to prospecting, without the risks"
    },
    {
      text: "Build lasting relationships with leads through consistent follow-up",
      heading: "Avoid having your personaldfksdkfhskdjhfks inkedin account restricted by renting a TopUzer profile",
      paragraph: "By automating your own accountsdf, you run the risk of having your account banned. Don’t risk losing your connections, former colleagues and prospects. With TopUzer, take advantage of an account dedicated to prospecting, without the risks"
    },
    {
      text: "Organize and focus your efforts by segmenting your leads",
       heading: "Avoid having your personal klsjakldsfkalfj account restricted by renting a TopUzer profile",
      paragraph: "By automating your own account, you run the risk of having your account banned. Don’t risk losing your connections, former colleagues and prospects. With TopUzer, take advantage of an account dedicacjdjlsdjflsjd hfdsdofhsflkdsjflksd pecting, without the risks"
    }
  ];

  return (
    <div className="flex flex-col justify-center items-center relative w-full bg-black overflow-hidden"
    >
      {/* Top Section */}
      <div className="flex flex-col items-center justify-center text-center px-4 pt-20 pb-7 bg-black text-gradient-white">
        <h1 className="font-inter font-bold text-4xl lg:text-6xl tracking-[0%] max-w-[697px]">
          TopUzer: The best choice for renting real LinkedIn accounts
        </h1>

        <p className="mt-6 font-inter font-normal text-[16px] leading-[16px] tracking-[0%] max-w-[936px] text-gradient-white opacity-100">
          Welcome to TopUzer, your best choice to rent a LinkedIn account. With
          verified, real profiles, you can amplify your outreach, streamline
          connections, and ensure consistent results, all while minimizing risks
          associated with LinkedIn automation.
        </p>
      </div>


      <div className="flex flex-col items-center justify-start  gap-1 ">

        <div className="flex items-center justify-center gap-4">

          <div className="flex flex-col justify-center items-center" >
            <p className="cursor-pointer text-white bg-[#0075FF] font-bold text-base py-3 px-4 rounded-full hover:bg-[#0066DD] transition-colors">
              Book a Meeting Now
            </p>
            <p className="font-inter font-normal text-[12px] leading-[32px]  text-[#B9B9B9]  w-[161px] h-[22px] flex items-center justify-center ">
              We will respond instantly on
            </p>
          </div>


          <div className="flex bg-[#1F1F29] justify-between gap-5 px-4 py-2 rounded-3xl -mt-4">
            {logos.map((logo, index) => (
              <div className="rounded-full bg-[#0B0B13] w-10 h-10 flex align-middle justify-center items-center
              ">
                <Image
                  key={index}
                  src={logo.src}
                  alt={logo.alt}
                  width={6}
                  height={6}
                  className="w-6 h-6"

                />
              </div>
            ))}


          </div>
        </div>



      </div>
     <div className="flex flex-col items-center w-[90%] md:w-[700px] lg:w-[1063px] mx-auto bg-[#0B0B1333] my-12 md:my-16 border-gradient-blue rounded-2xl p-6 md:p-10">
  <div className="flex flex-col items-center gap-6 md:gap-8 w-full">
    {/* Intro Paragraph */}
    <p className="font-inter font-medium text-[18px] md:text-[24px] lg:text-[32px] leading-snug text-center text-gradient-white">
      TopUzer is a platform that provides verified LinkedIn profiles for businesses and individuals seeking to enhance their LinkedIn outreach strategies.
    </p>

    {/* Feature Buttons Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
      {features.map((feature, index) => (
        <button
          key={index}
          onClick={() => setSelectedIndex(index)}
          className={`w-full font-light text-[14px] md:text-[16px] leading-[100%] text-center cursor-pointer text-white transition-all duration-300 rounded-full px-5 py-8 border-gradient-blue ${
            selectedIndex === index
              ? "bg-[#0066DD] font-bold"
              : ""
          }`}
        >
          {feature.text}
        </button>
      ))}
    </div>

    {/* Selected Feature Info */}
    <div className="mt-6 md:mt-10 px-4 text-center">
      <h3 className="font-inter font-semibold text-[20px] md:text-[24px] text-gradient-white mb-2 md:mb-4">
        {features[selectedIndex].heading}
      </h3>
      <p className="font-inter font-normal text-[14px] md:text-[16px] text-[#B9B9B9] max-w-[600px] mx-auto">
        {features[selectedIndex].paragraph}
      </p>
    </div>

    {/* CTA Button */}
    <button className="cursor-pointer text-white bg-[#0075FF] font-bold text-[14px] md:text-base py-2 md:py-3 px-6 mt-4 rounded-full hover:bg-[#0066DD] transition-colors">
      Scale Your Outreach
    </button>
  </div>
</div>

    </div>
  );
}

export default Hero;
