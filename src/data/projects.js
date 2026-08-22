import connectifyImg from "../assets/Picture1.png";
import portfolioImg from "../assets/Screenshot 2025-10-10 222118.png";
import quizImg from "../assets/quizapp.png";

export const projects = [
  {
    title: "Connectify",
    img: connectifyImg,
    tech: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.io",
      "JWT",
    ],
    desc:
      "A college-exclusive social platform featuring posts, stories, real-time messaging, authentication, groups and administrative management.",
    repo: "https://github.com/suhanipm/connectify_admin",
    demo: "https://ourinsta-1-5586.onrender.com",
  },

  {
    title: "Portfolio Website",
    img: portfolioImg,
    tech: [
      "React",
      "Vite",
      "Framer Motion",
      "CSS",
    ],
    desc:
      "A responsive personal portfolio designed around interactive motion, modern visual design and dark/light themes.",
    repo: "https://github.com/suhanipm/portfolio",
    demo: "https://portfolio-bg9m.vercel.app/",
  },

  {
    title: "Quiz Quest",
    img: quizImg,
    tech: [
      "React",
      "JavaScript",
      "CSS",
    ],
    desc:
      "An interactive quiz platform with category-based questions, dynamic scoring and an engaging responsive interface.",
    repo: "https://github.com/suhanipm/Quizquest",
    demo: "https://quizquest-three.vercel.app/",
  },
];