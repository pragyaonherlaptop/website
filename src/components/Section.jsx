import React from 'react';
import './Section.css';

/**
 * A titled content block used for About, Skills, Experience, etc.
 * Usage: <Section title="About Me">...content...</Section>
 */
function Section({ title, children }) {
  return (
    <section className="section">
      <h2 className="section-title">{title}</h2>
      <div className="section-body">{children}</div>
    </section>
  );
}

export default Section;
