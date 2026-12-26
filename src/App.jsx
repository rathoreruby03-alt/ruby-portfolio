import React, { useEffect, useState } from "react";import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight, FiArrowRight, FiGithub, FiLinkedin, FiMail, FiMenu, FiX } from "react-icons/fi";

const projects = [
  {
    number: "01", name: "Scribble_Clone", type: "Online multiplayer game",
    description: "A real-time multiplayer drawing and guessing game, built with React, Spring Boot, MySQL and JWT authentication.",
    stack: ["React", "Spring Boot", "MySQL", "JWT"], tone: "mint", mark: "SCRIBBLE",
    link: "https://skribble-frontend-sigma.vercel.app/"
  },
  {
    number: "02", name: "ShopSphere", type: "E-commerce",
    description: "A responsive shopping interface with product discovery, structured pages and a clean, conversion-focused experience.",
    stack: ["React", "JavaScript", "CSS", "REST API"], tone: "lavender", mark: "SHOP",
    link: "https://shopsphere-frontend-tau.vercel.app/"
  },
  {
    number: "03", name: "Eternam Wellness", type: "Wellness website",
    description: "Website and admin-dashboard development, including voucher management flows and frontend/backend integration.",
    stack: ["React", "Node.js", "Express", "MySQL"], tone: "peach", mark: "EW",
    link: "https://github.com/rathoreruby03-alt"
  },
  {
    number: "04", name: "Study Management", type: "Productivity app",
    description: "A study-focused application concept built to organise learning tasks and make progress easier to manage.",
    stack: ["React", "Vite", "Bootstrap"], tone: "blue", mark: "STUDY",
    link: "https://github.com/rathoreruby03-alt"
  },
  {
    number: "05", name: "SplitEasy", type: "Expense splitting app",
    description: "A simple app to split expenses among friends and family, with features for adding transactions and viewing balances.",
    stack: ["React", "Node.js", "Express", "MySQL"], tone: "green", mark: "SPLIT",
    link: "https://spliteasy-nine-inky.vercel.app/"
  }
];

const skills = [
  { title: "Frontend", items: "HTML · CSS · JavaScript · React · Bootstrap · Tailwind CSS" },
  { title: "Backend", items: "Java · Spring Boot · Node.js · Express.js · REST APIs" },
  { title: "Database", items: "MySQL · MongoDB · JDBC · JPA · Hibernate" },
  { title: "Tools", items: "Git · GitHub · Postman · VS Code · IntelliJ IDEA" }
];

const rise = {
  hidden: { opacity: 0, y: 35 },
  show: { opacity: 1, y: 0, transition: { duration: .75, ease: [0.22, 1, 0.36, 1] } }
};

function SectionLabel({ children }) {
  return <div className="section-label"><span>•••</span> /{children}/</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [cursor, setCursor] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const move = e => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    const sections = ["home", "about", "work", "contact"];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id.charAt(0).toUpperCase() + entry.target.id.slice(1));
      });
    }, { threshold: .35 });
    sections.forEach(id => document.getElementById(id) && observer.observe(document.getElementById(id)));
    return () => { window.removeEventListener("mousemove", move); observer.disconnect(); };
  }, []);

  const nav = ["About", "Work", "Contact"];
  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="site-shell">
      <div className="cursor-glow" style={{ left: cursor.x, top: cursor.y }} />
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>R<span>.</span>R</a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(item => <a key={item} className={active === item ? "active" : ""} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-resume" href="mailto:hello@example.com">Let's talk <FiArrowUpRight /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <FiX /> : <FiMenu />}</button>
      </header>

      <section className="hero" id="home">
        <div className="hero-kicker"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES <span className="kicker-line" /></div>
        <motion.div className="hero-copy" initial="hidden" animate="show" variants={rise}>
          <p className="eyebrow">HELLO, I'M RUBY RATHORE</p>
          <h1>Building digital<br /><em>experiences</em><span className="period">.</span></h1>
          <div className="hero-bottom">
            <p className="hero-intro">Full-stack developer focused on building thoughtful, responsive and useful web experiences.</p>
            <a href="#work" className="round-link" aria-label="Explore projects"><FiArrowDown /></a>
          </div>
        </motion.div>
        <div className="hero-index"><span>01 / 04</span><span>SCROLL TO EXPLORE</span></div>
        <div className="orbit orbit-large" /><div className="orbit orbit-small" />
      </section>

      <section className="intro-section" id="about">
        <div className="section-head"><SectionLabel>ABOUT ME</SectionLabel><span className="section-count">01 — WHO I AM</span></div>
        <div className="intro-grid">
          <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true }} variants={rise}>Curious by nature.<br /><span>Developer by craft.</span></motion.h2>
          <div className="intro-text">
            <p className="lead-copy">I enjoy turning ideas into clean, functional digital products.</p>
            <p>My work spans frontend interfaces, backend development and database-driven applications. I care about maintainable code, accessible layouts and the small details that make a product feel complete.</p>
            <a href="#contact" className="text-link">More about working together <FiArrowUpRight /></a>
          </div>
        </div>
        <div className="skills-grid">
          {skills.map((skill, i) => <motion.div className="skill-card" key={skill.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}>
            <span className="skill-number">0{i + 1}</span><h3>{skill.title}</h3><p>{skill.items}</p>
          </motion.div>)}
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="section-head"><SectionLabel>SELECTED WORK</SectionLabel><span className="section-count">02 — PROJECTS</span></div>
        <div className="work-title-row"><h2>Things I've <em>built</em><span className="period">.</span></h2><p>A selection of projects<br />and experiments.</p></div>
        <div className="project-list">
          {projects.map((project, i) => <motion.a href={project.link} target="_blank" rel="noreferrer" className={`project-card ${project.tone}`} key={project.name} initial={{ opacity: 0, y: 45 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .6, delay: i * .08 }}>
            <div className="project-meta"><span>{project.number} / 04</span><span>{project.type}</span></div>
            <div className="project-main">
              <div className="project-art"><span>{project.mark}</span><div className="art-ring ring-a" /><div className="art-ring ring-b" /></div>
              <div className="project-info"><h3>{project.name}</h3><p>{project.description}</p><div className="tag-row">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div></div>
              <span className="project-arrow"><FiArrowUpRight /></span>
            </div>
          </motion.a>)}
        </div>
      </section>

      <section className="experience-section">
        <div className="section-head"><SectionLabel>EXPERIENCE</SectionLabel><span className="section-count">03 — JOURNEY</span></div>
        <div className="experience-row"><span className="exp-date">Sep 2026 - Dec 2026</span><div><h3>Web Developer Intern</h3><p>XL Management Services</p></div><span className="exp-detail">Frontend development · UI implementation</span><FiArrowUpRight /></div>
        <div className="experience-note">Learning, building, iterating — one project at a time.</div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-head"><SectionLabel>GET IN TOUCH</SectionLabel><span className="section-count">04 — CONTACT</span></div>
        <p className="contact-overline">HAVE A PROJECT IN MIND?</p>
        <h2>Let's make<br /><em>something good.</em></h2>
        <a className="contact-email" href="mailto:rathoreruby03@gmail.com">rathoreruby03@gmail.com <FiArrowUpRight /></a>
        <div className="contact-bottom">
          <p>Open to opportunities, collaborations<br />and interesting conversations.</p>
          <div className="socials">
            <a href="https://github.com/rathoreruby03-alt" target="_blank" rel="noreferrer"><FiGithub /> GitHub</a>
            <a href="https://www.linkedin.com/in/ruby-rathore-b587b6280/" target="_blank" rel="noreferrer"><FiLinkedin /> LinkedIn</a>
            <a href="mailto:rathoreruby03@gmail.com"><FiMail /> Email</a>
          </div>
        </div>
      </section>
      <footer><a className="brand" href="#home">R<span>.</span>R</a><span>DESIGNED & BUILT WITH CARE</span><span>© {new Date().getFullYear()} RUBY RATHORE</span></footer>
    </main>
  );
}

function FiArrowDown() { return <FiArrowRight style={{ transform: "rotate(90deg)" }} />; }
export default App;