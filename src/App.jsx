import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Contact from './pages/Contact';
import './App.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        {/* Coming Soon placeholder for About & Courses */}
        <Route path="/about" element={<ComingSoon page="About Us" />} />
        <Route path="/courses" element={<ComingSoon page="Courses" />} />
        <Route path="*" element={<ComingSoon page="Page Not Found" />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

function ComingSoon({ page }) {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--cream)',
      paddingTop: '80px',
      textAlign: 'center',
      gap: '16px',
    }}>
      <div style={{ fontSize: '4rem' }}>🕌</div>
      <h2 style={{ color: 'var(--green-dark)', fontSize: '2rem' }}>{page}</h2>
      <p style={{ color: 'var(--text-mid)' }}>This page is coming soon. Check back later!</p>
      <a href="/" className="btn-primary" style={{ marginTop: '16px' }}>Go to Home</a>
    </div>
  );
}

export default App;
