"use client";
import { cn } from "@/lib/utils";

import React, { useEffect, useState } from "react";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";

export function InfiniteMovingCardsDemo() {
  return (
    <div className=
    {cn(
          "h-[40rem] ",
          "[background-size:40px_40px]",
          "[background-image:radial-gradient(#d4d4d4_1px,transparent_1px)]",
          "dark:[background-image:radial-gradient(#404040_1px,transparent_1px)]",
        )}

    >
    <div>
        <h2 className="text-center text-4xl font-bold p-10">Hear Our Harmony: Voices of Sucess</h2>
     </div>
    <div className=" rounded-md flex flex-col antialiased bg-white dark:bg-black dark:bg-grid-white/[0.05] items-center justify-center relative overflow-hidden">
      <InfiniteMovingCards
        items={testimonials}
        direction="right"
        speed="normal"
      />
    </div>
    </div >
  );
}

const testimonials = [
  {
    quote:
      "Joining this academy was the turning point for my musical career. The depth of knowledge provided in the guitar mastery course is unparalleled. I finally understood the 'why' behind the music, not just the 'how'. From complex jazz harmony to high-speed shredding, the curriculum covers everything a modern guitarist needs to survive in the industry today.",
    name: "Alex Johnson",
    title: "Lead Guitarist, The Soundwaves",
  },
  {
    quote:
      "The vocal training here is nothing short of miraculous. I used to struggle with vocal fatigue after just thirty minutes of performance, but the techniques I learned about breath support and resonance have completely changed my endurance. I can now hit high notes with clarity and power that I previously thought were beyond my natural range.",
    name: "Samantha Reed",
    title: "Session Vocalist & Performer",
  },
  {
    quote:
      "Transitioning from a bedroom producer to a professional audio engineer seemed impossible until I took the Music Production & Sound Design course. The hands-on training with industry-standard plugins and the detailed modules on mixing and mastering gave me the edge I needed. My tracks now have that professional 'sheen' and clarity.",
    name: "Marcus Chen",
    title: "Electronic Music Producer",
  },
  {
    quote:
      "I’ve always loved the piano but felt stuck in a plateau for years. The personalized feedback and the focus on contemporary improvisation helped me break through my creative blocks. Now, I don't just read sheet music; I can sit down at any piano and express my emotions through original melodies and complex chord progressions.",
    name: "David Miller",
    title: "Classical & Jazz Pianist",
  },
  {
    quote:
      "The songwriting workshop is a masterclass in storytelling. It forced me to look deeper into my lyrics and find the universal truth in my personal experiences. The community here is amazing, and the collaborative environment pushed me to write my best work yet. I’ve already seen a massive jump in my Spotify engagement since applying these techniques.",
    name: "Elena Rodriguez",
    title: "Independent Singer-Songwriter",
  },
  {
    quote:
      "As a drummer, timing is everything. The rhythm and percussion modules provided here are incredibly rigorous but rewarding. I learned how to lock in with the bass player and explore polyrhythms that I never dared to try before. My groove has become much tighter, and I've started getting more session work as a result.",
    name: "Chris Thompson",
    title: "Professional Session Drummer",
  },
  {
    quote:
      "Understanding the business side of music is just as important as the art itself. The Music Business 101 course taught me about copyrights, royalties, and digital distribution in a way that was easy to grasp. I finally feel like I have control over my career and my intellectual property. This is essential knowledge for any modern artist.",
    name: "Sophia Martinez",
    title: "Music Business Consultant",
  },
  {
    quote:
      "The cinematic scoring course opened up a whole new world for me. Learning how to translate visual emotions into orchestral arrangements was a dream come true. The technical training on MIDI orchestration and virtual instruments was top-notch, allowing me to land my first gig scoring for an independent short film.",
    name: "Julian Brooks",
    title: "Film Composer",
  }
];
