import { HoverEffect } from "./ui/card-hover-effect";

export function MusicInstruments() {
  return (
    <div className="max-w-5xl mx-auto px-8">
      <HoverEffect items={projects} />
    </div>
  );
}
export const projects = [
{
    title: "Guitar Mastery",
    description: "Master the art of acoustic and electric guitar with our comprehensive step-by-step guides.",
    link: "https://your-site.com/guitar",
  },
  {
    title: "Vocal Training",
    description: "Develop your voice range and learn professional singing techniques from industry experts.",
    link: "https://your-site.com/vocals",
  },
  {
    title: "Music Production",
    description: "Learn how to compose, mix, and master your tracks using modern DAWs like Ableton and FL Studio.",
    link: "https://your-site.com/production",
  },
  {
    title: "Piano Foundations",
    description: "Start your journey with the piano, covering classical basics to contemporary jazz styles.",
    link: "https://your-site.com/piano",
  },
  {
    title: "Songwriting",
    description: "Turn your emotions into lyrics and melodies with our creative songwriting workshops.",
    link: "https://your-site.com/songwriting",
  },
  {
    title: "Music Business",
    description: "Understand the industry, from digital distribution to managing your intellectual property.",
    link: "https://your-site.com/business",
  },
];

