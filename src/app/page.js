"use client";
import React, { useState } from 'react';
import Background from './Components/Background/Background';
import Hero from './Components/Hero/Hero';

export default function HomePage() {
  const HeroData = [
    { text1: "Dive into", text2: "What you love" },
    { text1: "Indulge", text2: "Your passion" },
    { text1: "Give into", text2: "your passion" }
  ];

  const [heroCount, setHeroCount] = useState(2);
  const [playStatus, setPlayStatus] = useState(false);

  return (
    <div>
      <Background HeroData={HeroData[heroCount]} heroCount={heroCount} playStatus={playStatus} />
      <Hero
        heroCount={heroCount}
        HeroData={HeroData}
        setHeroCount={setHeroCount}
        setPlayStatus={setPlayStatus}
        playStatus={playStatus}
      />
    </div>
  );
}


