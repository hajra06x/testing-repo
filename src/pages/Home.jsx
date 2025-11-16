import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";

const Home = () => {
  return (
    <motion.div
      className="home-page"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="home-content">
        <motion.h1
          className="home-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <span className="highlight">Hajra Rashid</span>
        </motion.h1>

        <motion.h2
          className="home-tagline"
  initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <ReactTyped
            strings={[
              "Business Student | Future Enterpreneur and Finance Professional",
              "Building Modern Web Apps with React & CSS",
            ]}
            typeSpeed={60}
            backSpeed={40}
            loop
          />
        </motion.h2>

        <motion.p
          className="home-about"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          I am a BS Economics student at SOC, University of the Punjab, pursuing
 business with strong determination and professional growth. I am
          passionate about ebing an enterpreneur and continuously
          learning new experiences. My goal is to
          become a skilled enterpreneur and deliver impactful 
          solutions that make a difference.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <Link to="/portfolio" className="home-btn">
            View Portfolio
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Home;