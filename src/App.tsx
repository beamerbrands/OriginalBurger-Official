import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import OGOnes from './pages/OGOnes';
import OGPartners from './pages/OGPartners';
import LiveOriginal from './pages/LiveOriginal';
import Stores from './pages/Stores';
import Contact from './pages/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <div className="min-h-screen bg-white">
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/og-ones" element={<OGOnes />} />
          <Route path="/og-partners" element={<OGPartners />} />
          <Route path="/live-original" element={<LiveOriginal />} />
          <Route path="/stores" element={<Stores />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
