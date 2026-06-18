import React from "react";
import "./Hero.css";
const Hero = ({
  heroCount,
  HeroData,
  setHeroCount,
  setPlayStatus,
  playStatus,
}) => {
  const currentHero = HeroData[heroCount];
  return (
    <div>

        <link
          href="https://fonts.googleapis.com/css2?family=Dosis:wght@200..800&family=Roboto+Condensed:ital,wght@0,100..900;1,100..900&family=Ubuntu:ital,wght@0,300;0,400;0,500;0,700;1,300;1,400;1,500;1,700&display=swap"
          rel="stylesheet"
        >
      </link>
      <div className="hero-text">
        <p>{currentHero.text1}</p>
        <p>{currentHero.text2}</p>
      </div>
      <div className="hero-explore">
        <p>Explore the features</p>
        <img src="/assets/arrow_btn.png" alt="" />
      </div>

      <div className="hero-dot-play">
        <ul className="hero-dots">
          <li
            onClick={() => setHeroCount(0)}
            className={heroCount === 0 ? "hero-dot orange" : "hero-dot"}
          ></li>
          <li
            onClick={() => setHeroCount(1)}
            className={heroCount === 1 ? "hero-dot orange" : "hero-dot"}
          ></li>
          <li
            onClick={() => setHeroCount(2)}
            className={heroCount === 2 ? "hero-dot orange" : "hero-dot"}
          ></li>
        </ul>
        <div className="play">
          <img style={{width:"60px", height:"60px"}}
            onClick={() => {
              setPlayStatus(!playStatus);
            }}
            src={
              playStatus ? "/assets/pause_icon.png" : "/assets/play_icon.png"
            }
            alt=""
          />
          <p>See the video</p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
