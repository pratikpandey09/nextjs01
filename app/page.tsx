import  FeaturedCourses from "@/components/FeaturedCourses";
import HeroSection from "@/components/HeroSection";
import {StickyScrollRevealDemo} from "@/components/ScrollAnimation"
import {InfiniteMovingCardsDemo} from "@/components/TestiMonialsCards"
import {MusicInstruments} from "@/components/MusicInstruments"
import AnimatedTooltipSection from "@/components/AnimatedTooltip"
import Footer from "@/components/Footer"



export default function Home() {
  return (
    <div className=" flex-col items-center justify-center overflow-hidden bg-zinc-50 font-sans dark:bg-black">
      <HeroSection/>
      <FeaturedCourses/>
      <StickyScrollRevealDemo />
      <InfiniteMovingCardsDemo />
      <MusicInstruments />
      <AnimatedTooltipSection/>
      <Footer/>
    </div>
  );
}

