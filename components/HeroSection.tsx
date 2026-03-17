import React from 'react'
import { Boxes } from "@/components/ui/background-boxes";
import {NoiseBackgroundDemo} from "@/components/btn";


const HeroSection = () => {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-zinc-50 font-sans dark:bg-black">
        {/* <div className="upper "> */}
          {/* Background Animation */}
          <div className="absolute inset-0 overflow-hidden">
            <Boxes />
          </div>

          {/* Main Content */}
          <span className="text-center text-6xl z-10 md:text-7xl font-bold text-black dark:text-white">
            Master The Art of Music
          </span>

          <p className="my-5 max-w-2xl z-10 px-4 text-center text-lg text-zinc-600 dark:text-zinc-300">
            Dive into our comprehensive music courses and transform your musical journey today.
            Whether you're a beginner or looking to refine your skills, join us to unlock your true potential.
          </p>
          <NoiseBackgroundDemo />
        {/* </div> */}
    </div>
  )
}

export default HeroSection