import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { to: '/template', label: 'Template' },
  { to: '/#cara-kerja', label: 'Cara Kerja' },
  { to: '/#harga', label: 'Harga' },
  { to: '/blog', label: 'Blog' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  const handleHashClick = (hash) => {
    if (location.pathname === '/') {
      const el = document.querySelector(hash);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-background/85 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 sm:h-20">
        <Link to="/" className="flex items-center gap-2">
          <span className="font-display text-2xl sm:text-3xl italic font-semibold text-foreground tracking-tight">Lovelly</span>
          <span className="font-body text-[10px] uppercase tracking-[0.2em] text-muted-foreground hidden sm:block">Studio</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            l.to.startsWith('/#') ? (
              <Link key={l.to} to="/" onClick={() => handleHashClick(l.to.replace('/', ''))}
                className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">
                {l.label}
              </Link>
            ) : (
              <Link key={l.to} to={l.to}
                className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">
                {l.label}
              </Link>
            )
          ))}
          <Link to="/pesan" className="font-body text-sm bg-brown-dark text-primary-foreground px-6 py-2.5 rounded-full hover:opacity-90 transition-opacity">
            Buat Undangan
          </Link>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden p-2">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-background/95 backdrop-blur-md border-t border-border px-4 pb-6 pt-2">
            {links.map(l => (
              <Link key={l.to} to={l.to.startsWith('/#') ? '/' : l.to}
                onClick={() => l.to.startsWith('/#') && handleHashClick(l.to.replace('/', ''))}
                className="block py-3 font-body text-sm text-muted-foreground border-b border-border/50">
                {l.label}
              </Link>
            ))}
            <Link to="/pesan" className="block mt-4 text-center font-body text-sm bg-brown-dark text-primary-foreground px-6 py-3 rounded-full">
              Buat Undangan
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}