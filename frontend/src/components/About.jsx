import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";

const About = () => {
  return (
    <>
      <section className="about" id="about">
        <div className="container">
          <div className="banner">
            <div className="top">
              <h1 className="heading">ABOUT US</h1>
              <p>Where every meal tells a story.</p>
            </div>
            <p className="mid">
              Welcome to Zakaria's — a restaurant built on a passion for
              authentic flavors and unforgettable dining experiences. From our
              carefully crafted menu to our warm atmosphere, everything we do is
              designed to bring people together over great food. Whether you're
              joining us for a casual lunch or a special dinner, we promise a
              meal worth remembering.
            </p>
            <Link to={"/"}>
              Explore Menu{" "}
              <span>
                <HiOutlineArrowRight />
              </span>
            </Link>
          </div>
          <div className="banner">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800"
              alt="about"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
