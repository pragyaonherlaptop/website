import React from 'react';
import './Experience.css';

/** Renders a list of jobs: role, company, dates, description. */
function Experience({ jobs }) {
  return (
    <div className="experience">
      {jobs.map((job) => (
        <article key={`${job.role}-${job.company}`} className="experience-item">
          <header className="experience-header">
            <h3 className="experience-role">{job.role}</h3>
            <span className="experience-period">{job.period}</span>
          </header>
          <p className="experience-company">{job.company}</p>
          <p className="experience-description">{job.description}</p>
        </article>
      ))}
    </div>
  );
}

export default Experience;
