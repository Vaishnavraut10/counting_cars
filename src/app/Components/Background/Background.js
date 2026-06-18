import React from "react";
import "./Background.css";

const Background = ({ playStatus, heroCount }) => {
  let content;

  if (playStatus) {
    content = (
      <video className="Background" autoPlay loop muted>
        <source src="/assets/video1.mp4" type="video/mp4" />
      </video>
    );
  } else if (heroCount === 0) {
    content = <img className="Background"  src="/assets/image1.png" alt="" />;
  } else if (heroCount === 1) {
    content = <img className="Background" src="/assets/image2.png" alt="" />;
  } else if(heroCount === 2){
    content = <img className="Background" src="/assets/image3.png" alt="" />;
  }

  return (
    <div>{content}</div>
  )
};

export default Background;
