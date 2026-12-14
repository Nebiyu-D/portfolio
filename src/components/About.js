import './About.css';

export default function About() {
  return (
    <section
      id="about"
      className="about-section"
      aria-labelledby="about-heading"
    >
      <div className="about-container">
        <p className="about-badge">ABOUT ME</p>

        <h2 id="about-heading" className="about-title">
          I&rsquo;m passionate about creating digital solutions
        </h2>

        <p className="about-paragraph">
          I&rsquo;m a Computer Science graduate (B.Sc., Unity University, GPA 3.6)
          based in Addis Ababa with hands-on experience building web
          applications across the stack—from HTML, CSS, JavaScript, React, and
          Angular front ends to C# REST APIs. Having delivered the public
          website for Foy-Tech and engineered multi-module systems like TMS and
          SkillBridge, I focus on clean, maintainable code, clear
          communication, and reliable execution.
        </p>
      </div>
    </section>
  );
}
