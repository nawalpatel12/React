import React, { useState } from 'react';
import { ArrowRight, ChevronUp } from 'lucide-react';

const industriesData = [
  {
    id: 'fmcg',
    title: 'FMCG IMPORT & DISTRIBUTION',
    shortDesc:
      'Our FMCG import and distribution division operates through Vishwanath Trade House, Vishwanath Overseas, and DV...',
    fullDesc:
      'Our FMCG import and distribution division operates through Vishwanath Trade House, Vishwanath Overseas, and DV Group companies, establishing a robust network across national and regional markets to ensure reliable supply chains.',
  },
  {
    id: 'manufacturing',
    title: 'MANUFACTURING',
    shortDesc:
      'Gopal Soap Industries Pvt. Ltd., established in 1997, represents our manufacturing strength. The division focu...',
    fullDesc:
      'Gopal Soap Industries Pvt. Ltd., established in 1997, represents our manufacturing strength. The division focuses on high-quality consumer goods, driving efficiency, volume production, and consistent quality standards.',
  },
  {
    id: 'retail',
    title: 'SUPERMARKETS / RETAIL',
    shortDesc:
      'Our supermarket and retail division has built a strong and growing presence in the FMCG segment. We focus on o...',
    fullDesc:
      'Our supermarket and retail division has built a strong and growing presence in the FMCG segment. We focus on optimized store management, customer satisfaction, and modern retail automation solutions.',
  },
  {
    id: 'education',
    title: 'EDUCATION',
    shortDesc:
      'We strongly believe that quality education is the foundation of long-term societal development. Our education ...',
    fullDesc:
      'We strongly believe that quality education is the foundation of long-term societal development. Our education initiatives aim to empower future generations through modern learning frameworks and institutional excellence.',
  },
  {
    id: 'hospitality',
    title: 'HOSPITALITY',
    shortDesc:
      'DV Hospitality is developing its first hospitality property featuring 81 keys, designed to deliver comfort, qu...',
    fullDesc:
      'DV Hospitality is developing its first hospitality property featuring 81 keys, designed to deliver comfort, premium service standards, and exceptional guest experiences.',
  },
  {
    id: 'media',
    title: 'MEDIA',
    shortDesc:
      'The group has an active presence in the media sector, focusing on content creation, advertising, and communica...',
    fullDesc:
      'The group has an active presence in the media sector, focusing on content creation, advertising, digital media channels, and strategic corporate communication.',
  },
  {
    id: 'agriculture',
    title: 'AGRICULTURE',
    shortDesc:
      'Our agriculture division includes Trishakti Organic Fertilizer, located in Janakpur, dedicated to sustainable ...',
    fullDesc:
      'Our agriculture division includes Trishakti Organic Fertilizer, located in Janakpur, dedicated to sustainable farming solutions, soil nourishment, and supporting local farming communities.',
  },
  {
    id: 'food',
    title: 'FOOD & BEVERAGE',
    shortDesc:
      'Starting with its first restaurant in 2010, Masala Cottage Restaurant marked our entry into the food and bever...',
    fullDesc:
      'Starting with its first restaurant in 2010, Masala Cottage Restaurant marked our entry into the food and beverage industry, growing into a recognized culinary brand known for quality and service.',
  },
];

export default function IndustriesSection() {
  const [expandedIds, setExpandedIds] = useState([]);

  const toggleCard = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="bg-[#dbecf9] w-full py-5 sm:py-10 md:py-20 px-3 sm:px-6 lg:px-8 text-white">
      <div className="max-w-7xl mx-auto sm:px-4 ">
        {/* Section Heading */}
        <h1 className="text-center pb-4 sm:py-10 text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-black">
          Industries We Serve
        </h1>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 items-stretch">
          {industriesData.map((item) => {
            const isExpanded = expandedIds.includes(item.id);

            return (
              <div
                key={item.id}
                className="bg-[#F3F4F6] p-3 pb-4 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-lg rounded-sm"
              >
                <div>
                  <h3 className="text-gray-800 font-bold tracking-wide mb-4 uppercase text-sm sm:text-base">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4 text-md sm:text-md">
                    {isExpanded ? item.fullDesc : item.shortDesc}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => toggleCard(item.id)}
                    className="relative inline-flex items-center gap-2 text-[#44a5db] font-bold text-xs tracking-widest hover:text-sky-600 uppercase cursor-pointer"
                  >
                    <span className="absolute -left-2 w-10 h-10 bg-blue-400/30 rounded-full" />
                    <span className="relative z-10">
                      {isExpanded ? 'SHOW LESS' : 'KNOW MORE'}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-[#44a5db] relative z-10" />
                    ) : (
                      <ArrowRight className="w-4 h-4 text-[#44a5db] relative z-10" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
