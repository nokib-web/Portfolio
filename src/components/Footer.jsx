import React from 'react';
import { Link } from 'react-router-dom';
import { IDENTITY, VENTURES } from '../data/siteContent';

const Footer = () => {
  return (
    <footer className="border-t border-[var(--border)] py-10 mt-auto">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div>
          <p className="font-heading text-[17px] font-semibold text-[var(--text)]">
            {IDENTITY.fullName}
          </p>
          <p className="text-[13px] text-[var(--text-secondary)] mt-1">
            © {new Date().getFullYear()} · {IDENTITY.location}
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-[var(--text-secondary)]">
          <Link to="/" className="hover:text-[var(--text)] transition-colors">Home</Link>
          <Link to="/developer/blog" className="hover:text-[var(--text)] transition-colors">Writing</Link>
          <a href={IDENTITY.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)] transition-colors">GitHub</a>
          <a href={IDENTITY.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)] transition-colors">LinkedIn</a>
          <a href={VENTURES[0].url} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)] transition-colors">Upay Ache</a>
          <a href={VENTURES[1].url} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)] transition-colors">NRAT Labs</a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
