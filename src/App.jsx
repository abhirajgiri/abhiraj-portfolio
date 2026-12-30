import { useState, useEffect } from 'react';
import abhirajImg from './assets/abhiraj.jpg'
import './App.css'
import GlassSculpture from './components/GlassSculpture'

function App() {

useEffect(() => {
  const canvas = document.createElement("canvas");
  canvas.className = "cursor-trail";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");

  let points = [];
  let animationFrame;

  const resizeCanvas = () => {
    const dpr = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const handleMove = (event) => {
    if (event.pointerType === "touch") return;

    points.push({
      x: event.clientX,
      y: event.clientY,
      time: performance.now(),
    });

    if (points.length > 35) points.shift();

    if (!animationFrame) {
      animationFrame = requestAnimationFrame(drawTrail);
    }
  };

  const drawTrail = () => {
    const now = performance.now();

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    points = points.filter(point => now - point.time < 450);

    for (let i = 1; i < points.length; i++) {
      const previous = points[i - 1];
      const current = points[i];

      const age = now - current.time;
      const opacity = Math.max(0, 1 - age / 450);
      const progress = i / points.length;

      ctx.beginPath();
      ctx.moveTo(previous.x, previous.y);
      ctx.lineTo(current.x, current.y);

      ctx.lineWidth = 2 + progress * 5;
      ctx.lineCap = "round";
      ctx.strokeStyle = `rgba(56, 189, 248, ${opacity * 0.65})`;

      ctx.shadowBlur = 12;
      ctx.shadowColor = "#38bdf8";

      ctx.stroke();
    }

    if (points.length > 0) {
      animationFrame = requestAnimationFrame(drawTrail);
    } else {
      animationFrame = null;
    }
  };

  resizeCanvas();

  window.addEventListener("resize", resizeCanvas);
  document.addEventListener("pointermove", handleMove);

  return () => {
    window.removeEventListener("resize", resizeCanvas);
    document.removeEventListener("pointermove", handleMove);

    cancelAnimationFrame(animationFrame);
    canvas.remove();
  };
}, []);

  useEffect(() => {
  const createInkSplash = (event) => {
    const splash = document.createElement("span");

    splash.className = "ink-splash";

    splash.style.left = `${event.clientX}px`;
    splash.style.top = `${event.clientY}px`;

    document.body.appendChild(splash);

    splash.addEventListener("animationend", () => {
      splash.remove();
    });
  };

  document.addEventListener("pointerdown", createInkSplash);

  return () => {
    document.removeEventListener("pointerdown", createInkSplash);
  };
}, []);
  const [activeSection, setActiveSection] = useState("home");
  useEffect(() => {
  const sections = ["home", "about", "skills", "projects", "contact"];

  const observer = new IntersectionObserver(
    (entries) => {
      const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort(
          (a, b) => b.intersectionRatio - a.intersectionRatio
        );

      if (visibleSections.length > 0) {
        setActiveSection(visibleSections[0].target.id);
      }
    },
    {
      rootMargin: "-20% 0px -60% 0px",
      threshold: [0, 0.25, 0.5, 0.75, 1],
    }
  );

  sections.forEach((id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });

  return () => observer.disconnect();
}, []);
  const [theme, setTheme] = useState(() => {
  return localStorage.getItem("portfolio-theme") || "light";
});

const [ink, setInk] = useState(null);

const toggleTheme = () => {
  if (ink) return;

  const nextTheme = theme === "light" ? "dark" : "light";
  setInk(nextTheme);
};

  return (

<>
  {ink && (
  <div
    className={`theme-ink ${ink}`}
    onAnimationEnd={() => {
      setTheme(ink);
      document.documentElement.dataset.theme = ink;
      localStorage.setItem("portfolio-theme", ink);
      setInk(null);
    }}
  />
)}
  <button
  className="theme-toggle"
  onClick={toggleTheme}
  disabled={!!ink}
  aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
  title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
>
  {theme === "light" ? "☾" : "☀"}
</button>


    <main className={`portfolio ${theme}-theme`}>
      <nav className="navbar">
  <a
    href="#home"
    className={`logo ${activeSection === "home" ? "active" : ""}`}
  >
    AG.
  </a>

  <div className="nav-links">
    {["home", "about", "skills", "projects"].map((item) => (
      <a
        key={item}
        href={`#${item}`}
        className={activeSection === item ? "active" : ""}
      >
        {item.charAt(0).toUpperCase() + item.slice(1)}
      </a>
    ))}
  </div>

  <a
    href="#contact"
    className={`contact-btn ${activeSection === "contact" ? "active" : ""}`}
  >
    Let's Talk ↗
  </a>
</nav>

      <section className="hero" id="home">
        <p className="eyebrow">HELLO, I'M </p>

        <h1>
          Abhiraj
          <span>Giri.</span>
        </h1>
        <GlassSculpture />

        <p className="tagline">
          Student by status. Developer by ambition.
        </p>

        <p className="location">
          Computer Science Student · Meerut, India
        </p>

        <a href="#about" className="explore-btn">
          Explore my world ↓
        </a>
      </section>

      
<section id="about" className="section about-section">
  <div className="about-label">
    <span>01 / ABOUT ME</span>
    <span>GETTING TO KNOW ME</span>
  </div>

  <div className="about-content">
    <div className="about-heading">
      A curious mind,
      <span>always exploring.</span>
    </div>
    <div className="about-portrait">
  <img src={abhirajImg} alt="Abhiraj Giri" />
  <span>THE PERSON BEHIND THE CODE — 2026</span>
</div>
    <div className="about-description">
      <p>
        I'm Abhiraj Giri, a first-year Computer Science
        student at Subharti University × NIAT, India.
      </p>

      <p>
        Technology fascinates me. I'm constantly exploring
        how things work, learning new concepts, and turning
        curiosity into practical skills.
      </p>

      <p>
        Currently exploring full-stack development,
        problem-solving with Java, and the world of
        AI automation.
      </p>
    </div>
  </div>

  <div className="about-footer">
    <span>MEERUT, INDIA</span>
    <span>LEARNING · BUILDING · EXPLORING</span>
  </div>
</section>


      
<section id="skills" className="section skills-section">
  <div className="skills-header">
    <div>
      <span className="section-label">02 / MY TOOLKIT</span>
      <h2>Things I <span>work with.</span></h2>
    </div>
    <p>
      Technologies I'm exploring, learning and using
      to turn ideas into reality.
    </p>
  </div>

  <div className="skills-grid">
    {[
      { name: 'HTML', type: 'Markup', level: 'Familiar' },
      { name: 'CSS', type: 'Styling', level: 'Familiar' },
      { name: 'JavaScript', type: 'Programming', level: 'Learning' },
      { name: 'Java', type: 'Programming', level: 'Learning' },
      { name: 'Python', type: 'Programming', level: 'Explored' },
      { name: 'Git & GitHub', type: 'Version Control', level: 'Learning' },
      { name: 'n8n', type: 'AI Automation', level: 'Exploring' },
      { name: 'DSA', type: 'Problem Solving', level: 'Currently learning' },
    ].map((skill, index) => (
      <div className="skill-card" key={skill.name}>
        <span className="skill-number">
          0{index + 1}
        </span>
        <div>
          <h3>{skill.name}</h3>
          <p>{skill.type}</p>
        </div>
        <span className="skill-level">{skill.level}</span>
      </div>
    ))}
  </div>
</section>


      


<section id="projects" className="section projects-section">
  <div className="projects-header">
    <div>
      <span className="section-label">03 / SELECTED WORK</span>
      <h2>Ideas into <span>reality.</span></h2>
    </div>

    <p>
      A collection of things I've built,
      experimented with and learned from.
    </p>
  </div>
</section>


      
<section id="contact" className="section contact-section">

  <div className="contact-top">
    <span className="section-label">04 / GET IN TOUCH</span>
    <span>HAVE A PROJECT IN MIND?</span>
  </div>

  <div className="contact-content">
    <h2>
      Have an idea?
      <span>Let's talk.</span>
    </h2>

    <p>
      I'm always open to interesting conversations,
      collaborations and opportunities to build something meaningful.
    </p>

    <a
      href="mailto:giriabhiraj059@gmail.com"
      className="contact-email"
    >
      Get in touch <span>↗</span>
    </a>
  </div>

  <div className="contact-footer">
    <span>MEERUT, INDIA</span>
    <span>© 2026 ABHIRAJ GIRI</span>
  </div>

</section>

    </main>
    </>
  )
}

export default App
