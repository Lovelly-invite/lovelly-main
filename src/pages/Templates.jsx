import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

const TEMPLATES = [
  { id: 1, name: 'Sage Garden', category: 'Modern', price: 'Rp 125.000', popular: true, img: 'https://media.base44.com/images/public/6a16be2df22b70d3e964ac2b/a4180895a_generated_e0e58975.png' },
  { id: 2, name: 'Royal Emerald', category: 'Islami', price: 'Rp 125.000', img: 'https://media.base44.com/images/public/6a16be2df22b70d3e964ac2b/c6cda7d81_generated_0aad4256.png' },
  { id: 3, name: 'Wildbloom', category: 'Boho', price: 'Rp 75.000', img: 'https://media.base44.com/images/public/6a16be2df22b70d3e964ac2b/bca23cd10_generated_f8664e5f.png' },
  { id: 4, name: 'Pure Line', category: 'Minimalis', price: 'Rp 75.000', img: 'https://media.base44.com/images/public/6a16be2df22b70d3e964ac2b/2d4033201_generated_7935951c.png' },
  { id: 5, name: 'Burgundy Rose', category: 'Klasik', price: 'Rp 300.000', popular: true, img: 'https://media.base44.com/images/public/6a16be2df22b70d3e964ac2b/daef83b0f_generated_877c5bee.png' },
  { id: 6, name: 'Tropic Bliss', category: 'Modern', price: 'Rp 125.000', img: 'https://media.base44.com/images/public/6a16be2df22b70d3e964ac2b/b62592210_generated_98df37ac.png' },
];

const FILTERS = ['Semua', 'Modern', 'Klasik', 'Minimalis', 'Islami', 'Boho'];

export default function Templates() {
  const [filter, setFilter] = useState('Semua');
  const [search, setSearch] = useState('');

  const filtered = TEMPLATES.filter(t => {
    if (filter !== 'Semua' && t.category !== filter) return false;
    if (search && !t.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="font-body text-xs uppercase tracking-[0.25em] text-gold mb-3">Koleksi Lengkap</p>
          <h1 className="font-display text-4xl sm:text-5xl italic font-light">Template Undangan</h1>
          <p className="font-body text-sm text-muted-foreground mt-4 max-w-md mx-auto">Pilih dari 50+ desain cantik yang bisa disesuaikan dengan gaya pernikahanmu</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-10">
          <div className="flex flex-wrap justify-center gap-2">
            {FILTERS.map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`font-body text-xs px-5 py-2 rounded-full transition-all ${filter === f ? 'bg-brown-dark text-primary-foreground' : 'bg-secondary/50 text-muted-foreground hover:bg-secondary'}`}>
                {f}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari template..." className="pl-10 font-body text-sm rounded-full border-border" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((t, i) => (
            <motion.div key={t.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="group relative rounded-xl overflow-hidden bg-card shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
              <div className="aspect-[3/4] overflow-hidden">
                <img src={t.img} alt={t.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-brown-dark/0 group-hover:bg-brown-dark/40 transition-all duration-500 flex items-end">
                  <div className="p-4 w-full translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <Link to="/pesan" className="block text-center font-body text-sm bg-primary-foreground/90 text-brown-dark py-2.5 rounded-full">Pesan Sekarang</Link>
                  </div>
                </div>
              </div>
              {t.popular && <span className="absolute top-3 right-3 font-body text-[10px] uppercase tracking-wider bg-gold text-brown-dark px-3 py-1 rounded-full">Populer</span>}
              <div className="p-4 flex justify-between items-center">
                <div>
                  <h3 className="font-body text-sm font-medium">{t.name}</h3>
                  <p className="font-body text-xs text-muted-foreground">{t.category}</p>
                </div>
                <span className="font-display text-sm italic text-gold">{t.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}