import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import ErrorBoundary from './components/Common/ErrorBoundary';
import SmoothScroll from './components/Common/SmoothScroll';
import SelectPersona from './components/SelectPersona';
import { getInitialLandingViewMode, saveLandingViewMode } from './config';
import { getPageSeo } from './lib/siteSeo';
import { getSiteOrigin, updateDocumentSeo } from './lib/documentSeo';
import { IDENTITY } from './data/siteContent';

// Route-based code splitting so the initial homepage stays fast on mobile data
const GalaxyLanding = lazy(() => import('./components/GalaxyLanding'));
const DeveloperLayout = lazy(() => import('./layouts/DeveloperLayout'));
const Home = lazy(() => import('./components/Home'));
const Blog = lazy(() => import('./components/Blog/Blog'));
const BlogPost = lazy(() => import('./components/Blog/BlogPost'));
const PersonaLayout = lazy(() => import('./layouts/PersonaLayout'));
const AdminLayout = lazy(() => import('./pages/Admin/AdminLayout'));
const Login = lazy(() => import('./pages/Admin/Login'));
const Dashboard = lazy(() => import('./pages/Admin/Dashboard'));

function PageLoader() {
  return (
    <div
      className="min-h-screen bg-[#FAF9F6] dark:bg-[#101114] text-[#60646C] dark:text-slate-400 flex items-center justify-center"
      role="status"
      aria-live="polite"
    >
      <span className="text-sm font-medium tracking-wide">Loading…</span>
    </div>
  );
}

function NotFoundPage() {
  useEffect(() => {
    document.title = `Page Not Found | ${IDENTITY.fullName}`;
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, follow';
    meta.setAttribute('data-page-seo', '');
    document.head.append(meta);
    return () => meta.remove();
  }, []);

  return (
    <main className="min-h-screen bg-[#FAF9F6] dark:bg-[#101114] text-[#18181B] dark:text-white flex items-center justify-center px-6 py-20">
      <div className="max-w-lg w-full border border-[#E6E4DF] dark:border-white/15 bg-white dark:bg-[#16181D] p-8 sm:p-10">
        <p className="text-[14px] font-medium text-[var(--accent)] mb-2">404</p>
        <h1 className="heading-section mb-3">This page could not be found.</h1>
        <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed mb-7">
          The link you followed may have moved or no longer exists.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/" className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[var(--accent)] text-white text-[14px] font-medium">
            Go Home
          </Link>
          <Link to="/developer" className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl border border-[var(--border)] text-[14px] font-medium">
            Developer Portfolio
          </Link>
        </div>
      </div>
    </main>
  );
}

function PageSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const cleanPath = pathname.replace(/\/+$/, '') || '/';
    // Skip overriding BlogPost's own dynamic article metadata
    if (cleanPath.includes('/blog/') && cleanPath.split('/').filter(Boolean).length >= 3) {
      return;
    }
    if (cleanPath.startsWith('/admin')) {
      document.title = `Admin | ${IDENTITY.fullName}`;
      return;
    }
    updateDocumentSeo(getPageSeo(cleanPath, getSiteOrigin()));
  }, [pathname]);
  return null;
}

function LandingWrapper() {
  const [viewMode, setViewMode] = useState(() => getInitialLandingViewMode());

  const toggleViewMode = () => {
    const newMode = viewMode === 'galaxy' ? 'grid' : 'galaxy';
    setViewMode(newMode);
    saveLandingViewMode(newMode);
  };

  if (viewMode === 'galaxy') {
    return (
      <ErrorBoundary fallback={<SelectPersona onViewModeChange={() => { setViewMode('grid'); saveLandingViewMode('grid'); }} />}>
        <Suspense fallback={<PageLoader />}>
          <GalaxyLanding onViewModeChange={toggleViewMode} />
        </Suspense>
      </ErrorBoundary>
    );
  }

  return <SelectPersona onViewModeChange={toggleViewMode} />;
}

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <SmoothScroll>
          <PageSeo />
          <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Landing page — Modern Editorial Grid default, optional CSS/SVG Galaxy View */}
            <Route path="/" element={<LandingWrapper />} />

            {/* Developer persona — full layout with blog */}
            <Route
              path="/developer/*"
              element={
                <DeveloperLayout>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/blog/:slug" element={<BlogPost />} />
                    <Route path="*" element={<Navigate to="" replace />} />
                  </Routes>
                </DeveloperLayout>
              }
            />

            {/* Writer persona */}
            <Route path="/writer/*" element={<PersonaLayout />} />

            {/* Friend persona */}
            <Route path="/friend/*" element={<PersonaLayout />} />

            {/* Philosopher persona */}
            <Route path="/philosopher/*" element={<PersonaLayout />} />

            {/* Admin Dashboard */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
            </Route>
            <Route path="/admin/login" element={<Login />} />

            {/* Genuine 404 view for unknown routes */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
        </SmoothScroll>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
