import { Link } from 'react-router-dom';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const HERO_IMG = 'https://media.base44.com/images/public/6a16be2df22b70d3e964ac2b/4b654dac6_generated_348a9bf2.png';

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 bg-secondary/60 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-green-live animate-pulse" />
              <span className="font-body text-xs text-muted-foreground">Undangan aktif dalam 10 menit</span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl italic font-light leading-[1.1] text-foreground">
              Cerita Cintamu, <br />
              <span className="font-semibold">Diabadikan</span> <br />
              dengan Indah
            </h1>
            <p className="font-body text-base sm:text-lg text-muted-foreground mt-6 max-w-md leading-relaxed">
              Undangan digital premium yang terasa mewah — mulai dari Rp 75.000. Pilih template, isi data, langsung sebar.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link to="/template" className="font-body text-sm bg-brown-dark text-primary-foreground px-8 py-3.5 rounded-full hover:opacity-90 transition-all hover:scale-[1.02] active:scale-[0.98]">
                Lihat Template
              </Link>
              <a href="#cara-kerja" className="font-body text-sm border border-border text-foreground px-8 py-3.5 rounded-full hover:bg-secondary/50 transition-all">
                Cara Kerja
              </a>
            </div>
          </motion.div>

          <motion.div style={{ y, opacity }} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end">
            <div className="relative w-72 sm:w-80 lg:w-96">
              <div className="absolute -inset-4 bg-gold/10 rounded-3xl blur-2xl" />
              <img src={HERO_IMG} alt="Contoh undangan digital Lovelly Studio" className="relative rounded-2xl shadow-2xl w-full object-cover" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}