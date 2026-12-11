import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeAdminPanel from './components/ResumeAdminPanel';
import NotFound from './components/NotFound';
import Cursor from './components/Cursor';
import Marquee from './components/Marquee';
import WhatsAppButton from './components/WhatsAppButton';
import { ScrollProgress } from './components/ui';

// Admin mode: visit /admin to access the upload panel
// e.g. http://localhost:5173/admin  (or yoursite.com/admin)
const isAdmin = window.location.pathname === '/admin';

const knownPaths = ['/', '/index.html', '/admin'];
const isNotFound = !knownPaths.includes(window.location.pathname.replace(/(.)\/+$/, '$1'));

function App() {
  if (isNotFound) {
    document.title = '404 — Under construction | Sharath Kumar V';
    return (
      <MotionConfig reducedMotion="user">
        <Cursor />
        <NotFound />
      </MotionConfig>
    );
  }
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-ink">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-lime focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <ScrollProgress />
        <Cursor />
        <WhatsAppButton />
        <Navbar />
        <main id="main">
          <Hero />
          <Marquee />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />

        {/* Admin-only: Resume PDF upload panel — hidden from normal visitors */}
        {isAdmin && <ResumeAdminPanel />}
      </div>
    </MotionConfig>
  );
}

export default App;
