import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const TEMPLATES = [
  { id: 1, name: 'Sage Garden', category: 'Modern', price: 'Rp 125.000', popular: true, img: 'https://media.base44.com/images/public/6a16be2df22b70d3e964ac2b/a4180895a_generated_e0e58975.png' },
  { id: 2, name: 'Royal Emerald', category: 'Islami', price: 'Rp 125.000', popular: false, img: 'https://media.base44.com/images/public/6a16be2df22b70d3e964ac2b/c6cda7d81_generated_0aad4256.png' },
  { id: 3, name: 'Wildbloom', category: 'Boho', price: 'Rp 75.000', popular: false, img: 'https://media.base44.com/images/public/6a16be2df22b70d3e964ac2b/bca23cd10_generated_f8664e5f.png' },
  { id: 4, name: 'Pure Line', category: 'Minimalis', price: 'Rp 75.000', popular: false, img: 'https://media.base44.com/images/public/6a16be2df22b70d3e964ac2b/2d4033201_generated_7935951c.png' },
  { id: 5, name: 'Burgundy Rose', category: 'Klasik', price: 'Rp 300.000', popular: true, img: 'https://media.base44.com/images/public/6a16be2df22b70d3e964ac2b/daef83b0f_generated_877c5bee.png' },
  { id: 6, name: 'Tropic Bliss', category: 'Modern', price: 'Rp 125.000', popular: false, img: 'https://media.base44.com/images/public/6a16be2df22b70d3e964ac2b/b62592210_generated_98df37ac.png' },
];

const FILTERS = ['Semua', 'Modern', 'Klasik', 'Minimalis', 'Islami', 'Boho'];

export default function TemplateShowcase() {
  const [filter, setFilter] = useState('Semua');
  const filtered = filter === 'Semua' ? TEMPLATES : TEMPLATES.filter(t => t.category === filter);

  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="font-body text-xs uppercase tracking-[0.25em] text-gold mb-3">Koleksi Template</p>
          <h2 className="font-display text-3xl sm:text-4xl italic font-light">Temukan Gaya yang Mencerminkan Kamu</h2>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`font-body text-xs px-5 py-2 rounded-full transition-all ${filter === f ? 'bg-brown-dark text-primary-foreground' : 'bg-secondary/50 text-muted-foreground hover:bg-secondary'}`}>
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((t, i) => (
            <motion.div key={t.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="group relative rounded-xl overflow-hidden bg-card shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
              <div className="aspect-[3/4] overflow-hidden">
                <img src={t.img} alt={t.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-brown-dark/0 group-hover:bg-brown-dark/40 transition-all duration-500 flex items-end">
                  <div className="p-4 w-full translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <Link to="/pesan" className="block text-center font-body text-sm bg-primary-foreground/90 text-brown-dark py-2.5 rounded-full backdrop-blur-sm">
                      Pilih Template
                    </Link>
                  </div>
                </div>
              </div>
              {t.popular && (
                <span className="absolute top-3 right-3 font-body text-[10px] uppercase tracking-wider bg-gold text-brown-dark px-3 py-1 rounded-full">Populer</span>
              )}
              <div className="p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-body text-sm font-medium">{t.name}</h3>
                    <p className="font-body text-xs text-muted-foreground">{t.category}</p>
                  </div>
                  <span className="font-display text-sm italic text-gold">{t.price}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/template" className="font-body text-sm text-foreground border-b border-foreground pb-0.5 hover:text-gold hover:border-gold transition-colors">
            Lihat Semua Template →
          </Link>
        </div>
      </div>
    </section>
  );
}