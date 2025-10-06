import React from "react";

function Prices() {
    const prices = [
        {
            title: "Europe",
            price: "120$",
            subtitle: "Starting From",
            features: [
                "Profile localized in Europe",
                "Works for all European countries",
                "Warmup made manually in Europe",
                "European dedicated IP",
                "Secure account access via our interface",
                "Managed digital footprint",
                "Replaced within 24 hours if necessary",
                "+35 / +100 connections and ready to use",
                "100% customizable",
            ],
        },
        {
            title: "CIS",
            price: "150$",
            subtitle: "Starting From",
            features: [
                "Profile localized in the USA",
                "Works for all American states",
                "Warmup made manually in the US",
                "US dedicated IP",
                "Secure account access via our interface",
                "Managed digital footprint",
                "Replaced within 24 hours if necessary",
                "+35 / +100 connections and ready to use",
                "100% customizable",
            ],
        },
        {
            title: "North America",
            price: "100$",
            subtitle: "Starting From",
            features: [
                "Profile localized in Asia",
                "Works for all Asian countries",
                "Warmup made manually in Asia",
                "Asian dedicated IP",
                "Secure account access via our interface",
                "Managed digital footprint",
                "Replaced within 24 hours if necessary",
                "+35 / +100 connections and ready to use",
                "100% customizable",
            ],
        },
        {
            title: "South America",
            price: "Ask Us",
            subtitle: "Tailored Solution",
            features: [
                "Profile localized in Asia",
                "Works for all Asian countries",
                "Warmup made manually in Asia",
                "Asian dedicated IP",
                "Secure account access via our interface",
                "Managed digital footprint",
                "Replaced within 24 hours if necessary",
                "+35 / +100 connections and ready to use",
                "100% customizable",
            ],
        },
    ];

    return (
        <div className="flex flex-col items-center justify-center my-16 px-4">

            <h1 className="text-gradient-white font-inter font-semibold text-[40px] sm:text-[32px] lg:text-[48px] leading-[110%] tracking-[0%] mb-10">
                Prices
            </h1>


            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-[1200px]">
                {prices.map((plan, index) => (
                    <div
                        key={index}
                        className="group border-2 border-gradient-blue bg-[#0B0B1333] rounded-[12px] 
                       flex flex-col items-center text-center px-6 py-8 
                       transition-all hover:scale-[1.02] duration-300 hover:bg-[#0075FF]"
                    >

                        <h2
                            className="text-white font-semibold text-2xl mb-2 px-5 py-1  rounded-full transition-all duration-300 
                         group-hover:bg-white group-hover:text-[#0075FF]"
                        >
                            {plan.title}
                        </h2>

                        <p className="text-sm text-white mb-1">{plan.subtitle}</p>
                        <p className="text-white font-bold text-3xl mb-4">{plan.price}</p>


                        <ul className="list-disc list-inside text-left text-white/80 space-y-2 text-sm mb-6">
                            {plan.features.map((feature, idx) => (
                                <li key={idx}>{feature}</li>
                            ))}
                        </ul>

                        <button
                            className="text-white font-semibold border border-white px-6 py-2 rounded-full 
                         transition-all duration-300 group-hover:bg-white group-hover:text-[#0075FF]"
                        >
                            Rent Account
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Prices;
