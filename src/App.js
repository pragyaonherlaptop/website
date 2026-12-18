import React, { useState, useEffect, useRef } from 'react';
import profile from './data/profile';
import Section from './components/Section';
import Skills from './components/Skills';
import Experience from './components/Experience';
import ContactLinks from './components/ContactLinks';
import Certifications from './components/Certifications';

function useTypingEffect(text, speed = 50) {
  const [displayed, setDisplayed] = useState('');
  useEffect(() => {
    let i = 0;
    setDisplayed('');
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);
  return displayed;
}

function useScrollReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    const els = ref.current?.querySelectorAll('.fade-in');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return ref;
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const typedTagline = useTypingEffect(profile.tagline, 40);
  const containerRef = useScrollReveal();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <main className="page" ref={containerRef}>
      <button
        className="theme-toggle"
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>

      <div className="card">
        <header className="profile-header">
          <img className="avatar" src={profile.avatarUrl} alt={`${profile.name} avatar`} />
          <h1 className="name">Hello, I&apos;m {profile.name}!</h1>
          <p className="tagline">{typedTagline}<span className="cursor">|</span></p>
          <p className="intro">{profile.about}</p>
        </header>

        <div className="fade-in">
          <Section title="Skills">
            <Skills skills={profile.skills} />
          </Section>
        </div>

        <div className="fade-in">
          <Section title="Experience">
            <Experience jobs={profile.experience} />
          </Section>
        </div>

        <div className="fade-in">
          <Section title="Education">
            {profile.education.map((edu) => (
              <p key={edu.degree} className="education-item">
                <strong>{edu.degree}</strong>
                <br />
                {edu.school}, {edu.period}
                {edu.note && (
                  <>
                    <br />
                    <span className="education-note">{edu.note}</span>
                  </>
                )}
              </p>
            ))}
          </Section>
        </div>

        <div className="fade-in">
          <Section title="Certifications">
            <Certifications certifications={profile.certifications} />
          </Section>
        </div>

        <div className="fade-in">
          <ContactLinks links={profile.links} />
        </div>
      </div>
    </main>
  );
}

export default App;