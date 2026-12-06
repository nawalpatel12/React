import { Download } from 'lucide-react';

const caseStudyPoints = [
  'Sales Fusion offers a dedicated and customized solution called SubERP, designed specifically to address the automation needs of rural sub-stockists.',
  'The SubERP implementation has enabled greater visibility and streamlined management of distribution chains deep within the rural areas of Nepal. This ensures smoother operations, better tracking, and improved efficiency across the network.',
  'Sales Fusion provides end-to-end ownership of the entire implementation process – from selecting the right solution, configuring it for specific needs, to providing hands-on support to ensure tangible results.',
];

export default function CaseStudySection() {
  return (
    <section className="bg-[#0e5288] w-full py-5 sm:py-10 md:py-20 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto sm:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-14 items-center">
          {/* Left Column: Case Study Image */}
          <div className="relative w-full max-w-md mx-auto">
            <div className="overflow-hidden rounded-tl-[40px] rounded-br-[80px]">
              <img
                src="/casestudy3.webp"
                alt="Rural nepal Case Study"
                loading="lazy"
                width="500"
                height="600"
                className="object-cover w-full h-50 sm:h-auto"
              />
            </div>
          </div>

          {/* Right Column: Case Study Details */}
          <div className="text-white">
            <p className="text-sm uppercase opacity-80 mb-3">Case Study</p>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-snug mb-10">
              DMS Implementation <br />
              for Rural Nepal
            </h1>

            <ul className="space-y-6 mb-10">
              {caseStudyPoints.map((point) => (
                <li key={point} className="mb-2">
                  <ul className="list-disc list-inside ps-2 sm:ps-5 text-sm sm:text-base leading-relaxed">
                    <li>{point}</li>
                  </ul>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="inline-flex items-center gap-2 bg-white text-[#3aa0df] text-sm font-semibold px-6 py-3 rounded-md hover:bg-gray-100 transition cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>DOWNLOAD NOW</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}