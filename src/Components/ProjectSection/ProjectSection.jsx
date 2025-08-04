import "./ProjectSection.css";
import img1 from "../../assets/Linkup.png";
import img2 from "../../assets/Lazzez.png";
import img3 from "../../assets/Codesync.png";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

export const ProjectSection = () => {
  const imageVariable = [img1, img2, img3];
  const navigate = useNavigate();
  const projects = [
    {
      name: "Link Up",
      github_link: "https://github.com/VedantDewangan/LinkUp",
      live_demo: "https://link-up-nitrr.netlify.app",
      description:
        "A social media web application built with React.js and WebSocket for seamless communication. Users can send and receive messages instantly, making it ideal for private or group conversations.",
    },
    {
      name: "Lazzez",
      github_link: "https://github.com/VedantDewangan/Lazzez.git",
      live_demo: "https://lazzez.netlify.app/",
      description:
        "Lazzez is a smart restaurant web app for a Raipur-based eatery. Built with React and Firebase, it offers Google Sign-In, online ordering, and an AI-powered feature that recommends dishes based on your mood. Fast, intuitive, and tailored for food lovers.",
    },
    {
      name: "Code Sync",
      github_link: "https://github.com/VedantDewangan/Code-Sync.git",
      live_demo: "https://code-sync-nitrr.netlify.app",
      description:
        "Code-Sync is a real-time collaborative C++ code editor built with React and Vite. Users can create or join temporary rooms, edit code together using Monaco Editor, and get live notifications when others join or leave. Includes code execution support.",
    },
  ];

  return (
    <>
      <motion.div
        id="Projects"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.3 }}
      >
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          My Latest Projects
        </motion.p>
        <div className="all_projects">
          {projects.map((project, i) => {
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                key={i}
              >
                <img src={imageVariable[i]} alt="project image" />
                <p>{project.name}</p>
                <Link target="blank" to={project.github_link}>
                  Github Link
                </Link>
                <Link target="blank" to={project.live_demo}>
                  Live Demo
                </Link>
              </motion.div>
            );
          })}
        </div>
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          onClick={() => {
            navigate("/projects");
          }}
        >
          See More
        </motion.button>
      </motion.div>
    </>
  );
};
