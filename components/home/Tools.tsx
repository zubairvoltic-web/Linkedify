import React from 'react';
import Image from 'next/image';

const toolsLayout = [
  { col: 1, items: [{ id: 1, name: 'Tool 1' }, { id: 2, name: 'Tool 2' }, { id: 3, name: 'Tool 3' }] },
  {
    col: 2,
    items: [
      { id: 4, name: 'Tool 4' },
      { id: 5, name: 'Tool 5' },
      { id: 6, name: 'Tool 6' },
      { id: 7, name: 'Tool 7' },
      { id: 8, name: 'Tool 8' },
    ],
  },
  { col: 3, items: [{ id: 9, name: 'Tool 9' }, { id: 10, name: 'Tool 10' }, { id: 11, name: 'Tool 11' }] },
];

const LinkedInToolsSection = () => {
  return (
    <div className="w-full px-4">
      <div className="w-full max-w-[1200px] border-gradient-blue my-10 sm:my-16 mx-auto rounded-2xl flex flex-col items-center justify-center px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
        
        {/* Heading */}
        <div className="flex flex-col items-center text-center lg:w-[980px]">
          <h1 className="text-gradient-white font-inter font-semibold text-[24px] sm:text-[32px] lg:text-[48px] leading-[110%] tracking-[0%]">
            LinkedIn Automation Tools
          </h1>
        </div>

        {/* Tools Layout */}
        <div className="w-full mt-10 flex flex-col items-center justify-center gap-8">
          {/* Each Row */}
          {toolsLayout.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="
                flex flex-wrap justify-center gap-6 
                sm:gap-8 md:gap-10
                w-full
              "
            >
              {row.items.map((tool) => (
                <div
                  key={tool.id}
                  className="flex items-center justify-center"
                >
                  <Image
                    src={`/tools/${tool.id}.svg`}
                    alt={tool.name}
                    width={180}
                    height={40}
                    className="object-contain w-[90px] sm:w-[130px] md:w-[150px] lg:w-[180px]"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="flex justify-center mt-10">
          <button className="cursor-pointer text-white bg-[#0075FF] font-bold text-sm sm:text-base py-3 px-6 rounded-full hover:bg-[#0066DD] transition-colors">
            See All and Compare
          </button>
        </div>
      </div>
    </div>
  );
};

export default LinkedInToolsSection;
