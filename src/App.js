import React from 'react';
import profile from './data/profile';
import Section from './components/Section';
import Skills from './components/Skills';
import Experience from './components/Experience';
import ContactLinks from './components/ContactLinks';
import Certifications from './components/Certifications';

function App() {
  return (
    <main className="page">
      <div className="card">
        <header className="profile-header">
          <img className="avatar" src={profile.avatarUrl} alt={`${profile.name} avatar`} />
          <h1 className="name">Hello, I'm {profile.name}!</h1>
          <p className="tagline">{profile.tagline}</p>
          <p className="intro">{profile.about}</p>
        </header>

        <Section title="Skills">
          <Skills skills={profile.skills} />
        </Section>

        <Section title="Experience">
          <Experience jobs={profile.experience} />
        </Section>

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

        <Section title="Certifications">
          <Certifications certifications={profile.certifications} />
        </Section>

        <ContactLinks links={profile.links} />
      </div>
    </main>
  );
}

export default App;