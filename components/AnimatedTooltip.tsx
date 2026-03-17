"use client";
import React from "react";
import { useScroll, useTransform } from "motion/react";
import { WavyBackground } from "./ui/wavy-background";
import { AnimatedTooltip } from "./ui/animated-tooltip";

const musicInstructors = [
  {
    id: 1,
    name: "Aravind Sharma",
    designation: "Guitar Virtuoso",
    image:
      "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z3VpdGFyfGVufDB8fDB8fHww",
  },
  {
    id: 2,
    name: "Marcus Lee",
    designation: "Music Producer",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Sarah Jenkins",
    designation: "Vocal Coach",
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Elena Petrov",
    designation: "Classical Pianist",
    image:
      "https://images.unsplash.com/photo-1552422535-c45813c61732?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    name: "Tyler Wright",
    designation: "Drumming Expert",
    image:
      "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    name: "Isabella Cruz",
    designation: "Songwriter",
    image:
      "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
];

const AnimatedTooltipSection = () => {
  return (
    <div className="relative w-full overflow-hidden flex flex-col items-center justify-center">
      {/* WavyBackground covers the entire section now */}
      <WavyBackground className="max-w-4xl mx-auto pb-20 flex flex-col items-center justify-center">
        <div className="px-4 md:px-6 text-center">
          {/* Responsive Heading - Optimized font sizes for mobile/desktop */}
          <h2 className="text-4xl md:text-5xl lg:text-7xl text-white font-bold inter-var text-center mb-6 tracking-tight">
            Our Instructors
          </h2>

          {/* Responsive Paragraph - Better line height and width for readability */}
          <p className="text-base md:text-xl text-neutral-200 font-normal inter-var text-center mb-12 max-w-2xl mx-auto leading-relaxed">
            "Meet the mentors who will guide you on your musical journey. At our
            core, we believe that everyone has a song within them, and our
            instructors are here to help you express it. With a patient,
            student-first approach, our teachers tailor every lesson to your
            individual pace and style."
          </p>
        </div>

        {/* Tooltip Container - Perfectly centered on top of waves */}
        <div className="flex flex-row items-center justify-center mb-10 w-full px-4">
          <AnimatedTooltip items={musicInstructors} />
        </div>
      </WavyBackground>
    </div>
  );
};

export default AnimatedTooltipSection;
