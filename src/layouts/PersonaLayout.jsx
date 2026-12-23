import React, { useState } from 'react';
import { useParams, useLocation, Navigate, Routes, Route } from 'react-router-dom';
import Header from '../components/Header';
import WriterHome from '../components/WriterHome';
import FriendHome from '../components/FriendHome';
import PhilosopherHome from '../components/PhilosopherHome';
import BlogPost from '../components/Blog/BlogPost';
import OnekoCat from '../components/Writer/OnekoCat';
import { getPersonaById } from '../data/personasData';

// Cat companion is optional and OFF by default so it never distracts or overlaps reading content.
const OptionalCat = () => {
  const [showCat, setShowCat] = useState(false);
  return (
    <>
      {showCat && <OnekoCat />}
      <div className="site-container pb-8 flex justify-end">
        <button
          type="button"
          onClick={() => setShowCat((v) => !v)}
          aria-pressed={showCat}
          className="text-[12px] font-medium text-[var(--text-secondary)] hover:text-[var(--text)] px-3 py-1.5 rounded-full border border-[var(--border)] transition-colors"
        >
          {showCat ? 'Hide companion cat' : 'Show companion cat'}
        </button>
      </div>
    </>
  );
};

const WriterWrapper = ({ children }) => (
  <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#141513] text-[#18181B] dark:text-[#F5F5F3] transition-colors duration-200 pt-16 overflow-x-hidden">
    <Header activePersonaId="writer" />
    {children}
    <OptionalCat />
  </div>
);

const FriendWrapper = ({ children }) => (
  <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#141312] text-[#1C1917] dark:text-[#F5F2EC] transition-colors duration-200 pt-16 overflow-x-hidden">
    <Header activePersonaId="friend" />
    {children}
    <OptionalCat />
  </div>
);

const PhilosopherWrapper = ({ children }) => (
  <div className="min-h-screen bg-[#0F1117] text-[#F5F5F5] pt-16 overflow-x-hidden">
    <Header activePersonaId="philosopher" />
    {children}
  </div>
);

const PersonaLayout = () => {
  const params = useParams();
  const location = useLocation();
  const personaId = params.personaId || location.pathname.split('/').filter(Boolean)[0];
  const persona = getPersonaById(personaId);

  if (!persona) return <Navigate to="/" replace />;
  if (persona.id === 'developer' || persona.slug === 'developer') return <Navigate to="/developer" replace />;

  if (persona.id === 'writer' || persona.slug === 'writer') {
    return (
      <Routes>
        <Route index element={<WriterWrapper><WriterHome persona={persona} /></WriterWrapper>} />
        <Route path="blog/:slug" element={<WriterWrapper><BlogPost /></WriterWrapper>} />
        <Route path="*" element={<Navigate to="" replace />} />
      </Routes>
    );
  }

  if (persona.id === 'friend' || persona.slug === 'friend') {
    return (
      <Routes>
        <Route index element={<FriendWrapper><FriendHome persona={persona} /></FriendWrapper>} />
        <Route path="blog/:slug" element={<FriendWrapper><BlogPost /></FriendWrapper>} />
        <Route path="*" element={<Navigate to="" replace />} />
      </Routes>
    );
  }

  if (persona.id === 'philosopher' || persona.slug === 'philosopher') {
    return (
      <Routes>
        <Route index element={<PhilosopherWrapper><PhilosopherHome persona={persona} /></PhilosopherWrapper>} />
        <Route path="blog/:slug" element={<PhilosopherWrapper><BlogPost /></PhilosopherWrapper>} />
        <Route path="*" element={<Navigate to="" replace />} />
      </Routes>
    );
  }

  return <Navigate to="/" replace />;
};

export default PersonaLayout;
