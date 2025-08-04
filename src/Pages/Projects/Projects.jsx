import React from "react";
import { motion } from "framer-motion";
import {
  FaShoppingCart,
  FaStickyNote,
  FaComments,
  FaGlobe,
} from "react-icons/fa";
import img1 from "../../assets/Linkup.png";
import img2 from "../../assets/Lazzez.png";
import img3 from "../../assets/Codesync.png";
import img4 from "../../assets/Portfolio.png";

export const Projects = () => {
  return (
    <>
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.3 }}
        id="Experience-com"
        className="experience-section"
      >
        <span
          className="back"
          onClick={() => {
            window.history.back();
          }}
        >
          Go Back
        </span>
        <header>
          <span className="heading">Projects</span>
        </header>
        <div className="experience-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="experience-card"
          >
            <FaGlobe className="experience-icon" />
            <h3 className="experience-role">Portfolio</h3>
            <p className="experience-duration">Updated January 2025</p>
            <ul className="experience-tasks">
              <li>
                Designed and developed a professional portfolio using modern web
                technologies.
              </li>
              <li>
                Showcased skills, projects, and work experience with smooth
                animations, transitions, and a responsive design.
              </li>
              <li>
                Integrated a toggle for light and dark modes, optimized for
                accessibility and user experience.
              </li>
              <li>
                <a
                  href="https://github.com/VedantDewangan/Portfolio-new.git"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="experience-link"
                >
                  GitHub Repository
                </a>
              </li>
            </ul>
            <img src={img4} alt="" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="experience-card"
          >
            <FaComments className="experience-icon" />
            <h3 className="experience-role">Link Up</h3>
            <p className="experience-duration">August 2025</p>
            <ul className="experience-tasks">
              <li>
                Developed a full-featured social media platform where users can
                register, verify their email via verification links, and manage
                their profiles.
              </li>
              <li>
                Implemented core social networking features including user
                search, follow requests with accept/reject options, and
                follower/following management.
              </li>
              <li>
                Built functionality for users to create posts and reels, with
                support for likes, comments, and saving content to personal
                collections.
              </li>
              <li>
                Integrated a real-time chat system allowing users to message
                their followers instantly, enhancing social interaction on the
                platform.
              </li>
              <li>
                <a
                  href="https://github.com/VedantDewangan/LinkUp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="experience-link"
                >
                  GitHub Repository
                </a>
              </li>
            </ul>
            <img src={img1} alt="" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="experience-card"
          >
            <FaShoppingCart className="experience-icon" />
            <h3 className="experience-role">Lazzez</h3>
            <p className="experience-duration">June 2025</p>
            <ul className="experience-tasks">
              <li>
                Developed Lazzez, a smart restaurant web app for a Raipur-based
                eatery using React, Vite, and Firebase for seamless online food
                ordering.
              </li>
              <li>
                Integrated Google Sign-In with Firebase Authentication and built
                an AI-powered recommendation system that suggests dishes based
                on user mood.
              </li>
              <li>
                Implemented a secure and reliable payment system using Razorpay,
                enabling real-time order placement and smooth checkout
                experience.
              </li>
              <li>
                <a
                  href="https://github.com/VedantDewangan/Lazzez"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="experience-link"
                >
                  GitHub Repository
                </a>
              </li>
            </ul>
            <img src={img2} alt="" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="experience-card"
          >
            <FaStickyNote className="experience-icon" />
            <h3 className="experience-role">Code Sync</h3>
            <p className="experience-duration">May 2025</p>
            <ul className="experience-tasks">
              <li>
                Developed a real-time collaborative C++ code editor using React
                (Vite) and WebSockets for seamless user interaction.
              </li>
              <li>
                Implemented temporary room creation and joining functionality
                with unique room IDs to facilitate secure and isolated coding
                sessions.
              </li>
              <li>
                Integrated the Monaco Editor to deliver a VS Code-like editing
                experience within the browser.
              </li>
              <li>
                Enabled real-time code synchronization and user presence updates
                using WebSocket events.
              </li>
              <li>
                Built backend logic with Node.js to execute and return C++ code
                output securely.
              </li>
              <li>
                Added toast notifications using react-hot-toast to inform users
                about room activity and execution results.
              </li>
              <li>
                <a
                  href="https://github.com/VedantDewangan/Code-Sync"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="experience-link"
                >
                  GitHub Repository
                </a>
              </li>
            </ul>
            <img src={img3} alt="" />
          </motion.div>
        </div>
      </motion.section>
    </>
  );
};
