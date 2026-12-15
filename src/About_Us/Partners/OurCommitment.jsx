import React from "react";
import { Handshake } from "lucide-react";

export default function OurCommitment (){

  return (
    <section className="w-full bg-white px-4 py-10 sm:px-8 md:px-12">

      <div className="max-w-7xl mx-auto">

        {/* Main Heading */}
        <h1 className="text-2xl sm:text-3xl font-bold text-sky-600 mb-5">
          The first step toward achieving exponential benefits far into the future
        </h1>

        {/* Quote */}
        <p className="text-gray-600 text-base sm:text-lg mb-10">
          “The beginning is the most important part of the work.” –Plato
        </p>

        {/* Paragraph 1 */}
        <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-5">
          <span className="text-sky-600 font-bold">
            A good start provides a strong and sound foundation
          </span>{" "}
          for a relationship. Partner onboarding is one of the most important
          steps of the partner-vendor relationship.
        </p>

        {/* Paragraph 2 */}
        <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-5">
          Alcatel-Lucent Enterprise Partner onboarding is a multistep,{" "}
          <span className="text-sky-600 font-bold">
            structured process
          </span>{" "}
          to initiate and{" "}
          <span className="text-sky-600 font-bold">
            integrate new participants
          </span>{" "}
          into the ALE Partner Program{" "}
          <span className="text-sky-600 font-bold">
            quickly and efficiently.
          </span>
        </p>

        {/* End Result */}
        <p className="text-gray-800 text-lg font-bold italic mb-8">
          The end result? A better Partner experience. Better business.
        </p>

        {/* Commitment Banner */}
        <div className="w-full max-w-5xl mx-auto bg-sky-500 rounded-xl py-6 px-4 text-center mb-12">

          <h2 className="text-white text-2xl sm:text-3xl font-bold">
            Our commitment
          </h2>

        </div>

        {/* Commitment Description */}
        <div className="flex flex-col items-center text-center">

          <h3 className="text-black text-lg sm:text-xl font-bold max-w-2xl leading-relaxed mb-8">
            Support our Partners along their journey, to reach their
            business goals while making it easy to work together.
          </h3>

          {/* Handshake Icon */}
          <Handshake
            size={150}
            strokeWidth={2.5}
            className="text-sky-500"
          />

        </div>

      </div>

    </section>
  );
};


