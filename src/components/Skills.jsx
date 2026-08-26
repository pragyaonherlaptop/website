import React from 'react';
import './Skills.css';

/** Renders the skills list as modern "chips" (small rounded tags). */
function Skills({ skills }) {
  return (
    <ul className="skills">
      {skills.map((skill) => (
        <li key={skill} className="skill-chip">
          {skill}
        </li>
      ))}
    </ul>
  );
}

export default Skills;
