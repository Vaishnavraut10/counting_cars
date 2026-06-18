"use client";
import React from "react";
import "./page.css";
import { useState } from "react";


const About = () => {
  const [activeRole, setActiveRole] = useState("Leadership");

  const roles = ["Leadership", "Editorial", "Founder"];

  const roleContent = {
    Leadership: (
      <div className="Leadership_box">
        <img
          className="leader_img"
          src="/assets/2022-jennifer-newman-headshot-purple-about-us.webp"
          alt=""
        />
        <img
          className="leader_img"
          src="/assets/aaron-bragman-headshot-square-purple.webp"
          alt=""
        />
        <img
          className="leader_img"
          src="/assets/alex-vetter-headshot-purple-square.webp"
          alt=""
        />
        <img
          className="leader_img"
          src="/assets/angelique-strong-marks-headshot-purple-4-scaled.webp"
          alt=""
        />
        <img
          className="leader_img"
          src="/assets/brian-normile-headshot-square-purple.webp"
          alt=""
        />
        <img
          className="leader_img"
          src="/assets/conner-golden-headshot-purple-square-scaled.webp"
          alt=""
        />
        <img
          className="leader_img"
          src="/assets/corinne-hanshaw-headshot-purple-1.webp"
          alt=""
        />
        <img
          className="leader_img"
          src="/assets/damon-bell-headshot-purple-about-us.webp"
          alt=""
        />
      </div>
    ),
    Editorial: (
      <div className="editorial_img_cont">
        <img
          className="editorial_img"
          src="/assets/julien-schneider-headshot-purple.webp"
          editorial
        />
        
        <img
          className="editorial_img"
          src="/assets/matthew-crawford-headshot-purple-2.webp"
          alt=""
        />
        <img
          className="editorial_img"
          src="/assets/mike-hanley-headshot-purple-square.webp"
          alt=""
        />
        <img
          className="editorial_img"
          src="/assets/joe-bruzek-headshot-purple-v2-scaled.webp"
          alt=""
        />
        <img
          className="editorial_img"
          src="/assets/joe-bruzek-headshot-purple-v2-scaled.webp"
          alt=""
        />
        <img
          className="editorial_img"
          src="/assets/conner-golden-headshot-purple-square-scaled.webp"
          alt=""
        />
        <img
          className="editorial_img"
          src="/assets/corinne-hanshaw-headshot-purple-1.webp"
          alt=""
        />
        <img
          className="editorial_img"
          src="/assets/greg-heidorn-headshots-purple-1.webp"
          alt=""
        />
        <img
          className="editorial_img"
          src="/assets/angelique-strong-marks-headshot-purple-4-scaled.webp"
          alt=""
        />
        <img
          className="editorial_img"
          src="/assets/aaron-bragman-headshot-square-purple.webp"
          alt=""
        />
        <img
          className="editorial_img"
          src="/assets/2022-jennifer-newman-headshot-purple-about-us.webp"
          alt=""
        />
        <img
          className="editorial_img"
          src="/assets/brian-normile-headshot-square-purple.webp"
          alt=""
        />
        <img
          className="editorial_img"
          src="/assets/greg-heidorn-headshots-purple-1.webp"
          alt=""
        />
      </div>
    ),
    Founder: (
      <div className="founder_cont">
        <img className="founder_img" src="/assets/img-1014025617-1456432722628.webp" alt="" />
        <img className="founder_img" src="/assets/img214590558-1456432721310.webp" alt="" />
        <img className="founder_img" src="/assets/img834009460-1456432722526.webp" alt="" />
      </div>
    ),
  };
  return (
    <div>
      <div className="about_cont">
        <img
          className="about_image"
          src="/assets/pexels-shkrabaanthony-7144253.jpg"
          alt=""
        />
        <div className="Hero_about_us_container">
          <p className="hero_about_us">About Us</p>
        </div>

        <p className="who_we_are">Who we are</p>
        <p className="who_we_are_discription">
          Cars.com is the No. 1 most recognized automotive marketplace visited
          by more than 25 million in-market consumers each month. Launched in
          1998 and headquartered in Chicago, Cars.com empowers shoppers with the
          data, resources and digital tools needed to make informed buying
          decisions and seamlessly connect with automotive retailers. Cars.com
          is the flagship offering from Cars.com Inc. d/b/a Cars Commerce, an
          audience-driven technology company empowering automotive that
          simplifies everything about buying and selling cars. Learn more at
          www.carscommerce.inc.
        </p>
        <div className="our_root">
          <img
            className="our_root_img"
            src="/assets/pexels-ekaterina-bolovtsova-4049960.jpg"
            alt=""
          />
          <div className="root_black_frame"></div>
          <p className="our_root_heading">our root</p>
          <p className="our_root_text">
            Cars.com invented car search. Our site and innovative solutions
            connect buyers and sellers to match people with their perfect car.
            With our people spread across the U.S. we still maintain a startup
            culture with innovation and passion for our people at the core of
            everything we do. Cars.com has an award-winning brand, leadership
            team, and the best and brightest employees in the industry. We’ve
            been featured as one of the top places to work by The Chicago
            Tribune, Built in Chicago, Chicago Innovation, and U.S. News & World
            Report. Alex Vetter, President and CEO, Cars.com
          </p>
        </div>
        <div className="our_people">
          <p className="Our_people">Our People</p>

          <nav>
            <ul style={{ display: "flex", listStyle: "none", padding: 0 ,marginLeft: "80px"}}>
              {roles.map((role) => (
                <li
                  key={role}
                  onClick={() => setActiveRole(role)}
                  style={{
                    marginRight: "20px",
                    cursor: "pointer",
                    fontWeight: activeRole === role ? "bold" : "normal",
                  }}
                >
                  {role}
                </li>
              ))}
            </ul>
            <div class="our_people_horizontal"></div>
          </nav>
          <div className="role_wrapper" style={{ marginTop: "20px" }}>
            {roleContent[activeRole]}
          </div>
        </div>
        <div className="pressroom">
          <p id="pressform_heading">From Pressroom</p>
          <div className="press_boxes">
            <div className="press">
            <p>Cars.com to Participate in Upcoming Investor Conference</p>
            <p>May 8, 2025</p>
            </div>
            <div className="press">
              <p>Cars.com Reports First Quarter 2025 Results</p>
              <p>May 8, 2025</p>
            </div>
            <div className="press">
              <p>CARS to Announce First Quarter 2025 Financial Results</p>
              <p>Apr 24, 2025</p>
            </div>
          </div>
          <p id="view_press">View all press release</p>
        </div>
        <div className="contact">
          <div className="contact_us">
            <p>Contact <br></br>us  Today</p>
          </div>
          <div className="chat_button">
            <p>Chat</p>
            <button>Start chat</button>
          </div>
          <div className="feedback">
            <p>Feedback</p>
            <button>Leave Feedback</button>
          </div>
        </div>
      </div>
    </div>
    
  );
};

export default About;
