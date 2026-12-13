// src/About/AboutOverviewSection.jsx
const DEFAULT_PARAGRAPHS = [
  "SalesFusion helps CPG brands transform their Sales & Distribution Management, making operations more effective, efficient, and transparent.",
  "SalesFusion is a specialist in Distribution Automation, delivering an integrated Route-to-Market (RTM) solution tailored to evolving business needs.",
  "SalesFusion is committed to delivering next-generation Route-to-Market IT platforms with a strong focus on customer success and long-term growth.",
  "SalesFusion empowers sales and distribution teams with state-of-the-art IT automation systems that drive productivity and visibility.",
  "With SalesFusion’s solutions, customers achieve significant business benefits through end-to-end automation of the after-sales value chain, powered by advanced and reliable technology.",
];

export default function AboutOverviewSection({
  paragraphs = DEFAULT_PARAGRAPHS,
}) {
  return (
    <section className="w-full bg-sky-100 px-3 py-5 sm:px-6 sm:py-10 md:py-20 lg:px-8">
      <div className="mx-auto max-w-285 sm:px-5">
        <div className="mx-auto space-y-5 text-center md:py-10">
          {paragraphs.map((text, index) => (
            <p
              key={index}
              className="text-md font-sans text-[#242360]"
            >
              {text}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}