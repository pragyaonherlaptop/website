import React from 'react';
import './Certifications.css';

/** Renders licenses & certifications as a compact list. */
function Certifications({ certifications }) {
  return (
    <ul className="certs">
      {certifications.map((cert) => (
        <li key={cert.name} className="cert-item">
          <span className="cert-name">{cert.name}</span>
          <span className="cert-meta">
            {cert.issuer} · {cert.year}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default Certifications;
