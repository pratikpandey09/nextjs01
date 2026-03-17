"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";


const MusicContent = [
  {
    title: "Advanced Guitar Mastery & Music Theory",
    description: "Embark on a comprehensive musical journey designed to take you from fundamental string mechanics to advanced improvisational techniques. This course begins with the absolute basics of acoustic guitar, covering ergonomics, finger placement, and the essential open chords that form the backbone of popular music. As we progress, we dive deep into the world of Music Theory, unraveling the logic behind scale construction, interval relationships, and harmonic progressions. The electric guitar modules explore the science of tone, teaching you how to manipulate distortion, delay, and reverb to find your unique sound. You will master blues improvisation, pentatonic fluency, and jazz fusion concepts that allow for creative freedom across the fretboard. By the end of this program, you won't just be playing songs; you will be composing original solos and complex melodies. We also include specialized workshops on fingerstyle arrangements and percussive guitar techniques to give your playing a professional, modern edge that stands out in any performance setting."
  },
  {
    title: "Professional Vocal Training & Performance",
    description: "Unlock the full potential of your natural instrument with our professional vocal training program. This curriculum is meticulously crafted to improve your range, texture, and technical precision. We start with the physiological foundations of singing—focusing on diaphragmatic breathing, posture, and vocal cord health to ensure longevity in your career. You will learn the art of 'vocal placement,' mastering the transitions between your chest voice, head voice, and the elusive mixed voice to eliminate 'breaks' in your singing. Our ear-training sessions and pitch-correction exercises are designed to sharpen your musical intuition, making you a more reliable performer in live environments. Beyond technicality, we explore the nuances of vocal expression, including vibrato control, falsetto, and contemporary riffs used in modern Pop and R&B. The course also covers stage presence and microphone technique, teaching you how to connect with an audience emotionally while maintaining perfect sonic clarity on stage or in the studio."
  },
  {
    title: "Full-Stack Music Production & Sound Design",
    description: "In today’s digital age, being a musician often means being your own producer. This course offers an exhaustive deep-dive into industry-standard Digital Audio Workstations (DAWs) like Ableton Live, Logic Pro, and FL Studio. We guide you through the entire lifecycle of a track—from the initial spark of an idea to a polished, radio-ready master. You will learn the intricacies of drum programming, MIDI sequencing, and multi-layered synthesis. Our sound design modules teach you how to build custom patches from scratch using subtractive, additive, and granular synthesis, ensuring your music doesn't just sound like a preset. The mixing section covers the essential 'holy trinity' of production: EQ, Compression, and Spatial Effects. You will understand how to create headroom, balance frequencies, and use limiting to achieve commercial loudness without sacrificing dynamic range. Whether you are interested in scoring for films or producing underground dance music, this course provides the technical roadmap to professional-grade sonic excellence."
  },
  {
    title: "Piano Foundations & Contemporary Composition",
    description: "The piano is the ultimate tool for understanding the language of music. This course bridges the gap between traditional classical discipline and modern contemporary flair. We begin with the essentials of sight-reading and notation, building a solid foundation in rhythmic accuracy and hand independence. You will explore major and minor scales, chord inversions, and the arpeggios that add movement to your arrangements. As the course evolves, we move into contemporary song structures, teaching you how to harmonize melodies and improvise over complex lead sheets. Specialized modules on the use of the sustain pedal and touch dynamics help you breathe life and emotion into every note you play. Additionally, we integrate modern technology by showing you how to use digital keyboards as MIDI controllers for software instruments. This dual approach ensures you are equally comfortable playing a grand piano in a concert hall or a synthesizer in a high-tech recording studio, making you a versatile and highly sought-after keyboardist."
  }
];
export function StickyScrollRevealDemo() {
  return (
    <div className="">
      <StickyScroll content={MusicContent} />
    </div>
  );
}
