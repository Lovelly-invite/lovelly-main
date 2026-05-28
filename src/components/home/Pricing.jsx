import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const packages = [
  {
    name: 'Bunga Awal',
    subtitle: 'Basic',
    price: '75.000',
    desc: 'Sempurna untuk undangan sederhana dan elegan',
    features: ['1 Template Pilihan', 'Nama Tamu', 'RSVP', 'Peta Lokasi', 'Musik Latar', '1x Revisi'],
    featured: false,
    dark: false,
  },
  {
    name: 'Standard Elegance',
    subtitle: 'Paling Populer',
    price: '125.000',
    desc: 'Fitur lengkap untuk momen spesialmu',
    features: ['Semua fitur Basic', 'Galeri Foto & Video', 'Countdown Timer', 'Amplop Digital', '3x Revisi', 'Custom Domain'],
    featured: true,
    dark: false,
  },
  {
    name: 'Grand Lovely',
    subtitle: 'Premium',
    price: '300.000',
    desc: 'Pengalaman undangan paling mewah',
    features: ['Semua fitur Standard', 'Video Opening', 'Filter Instagram', 'Live Streaming Embed', 'Unlimited Revisi', 'Priority Support'],
    featured: false,
    dark: true,
  },
];

export default function Pricing() {
  return (
    <section id="harga" className="py-20 sm:py-28 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="font-body text-xs uppercase tracking-[0.25em] text-gold mb-3">Paket Harga</p>
          <h2 className="font-display text-3xl sm:text-4xl italic font-light">Investasi untuk Momen Berharga</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {packages.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              className={`relative rounded-2xl p-6 sm:p-8 transition-all hover:-translate-y-1 ${p.dark ? 'bg-brown-dark text-primary-foreground shadow-2xl ring-1 ring-gold/30' : 'bg-card border border-border/50 hover:shadow-xl'} ${p.featured ? 'ring-2 ring-gold md:scale-105' : ''}`}>
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 font-body text-[10px] uppercase tracking-wider bg-gold text-brown-dark px-4 py-1 rounded-full">
                  {p.subtitle}
                </span>
              )}
              <h3 className="font-display text-xl italic font-semibold">{p.name}</h3>
              <p className={`font-body text-xs mt-1 ${p.dark ? 'text-primary-foreground/75' : 'text-muted-foreground'}`}>{p.desc}</p>
              <div className="mt-6 mb-6">
                <span className={`font-body text-xs ${p.dark ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>Rp</span>
                <span className="font-display text-4xl italic font-semibold ml-1">{p.price}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {p.features.map(f => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className={`h-4 w-4 flex-shrink-0 ${p.dark ? 'text-gold' : 'text-gold'}`} />
                    <span className={`font-body text-xs ${p.dark ? 'text-primary-foreground/90' : 'text-muted-foreground'}`}>{f}</span>
                  </li>
                ))}
              </ul>
              <Link to="/pesan"
                className={`block text-center font-body text-sm py-3 rounded-full transition-all hover:scale-[1.02] active:scale-[0.98] ${p.dark ? 'bg-gold text-brown-dark' : p.featured ? 'bg-brown-dark text-primary-foreground' : 'border border-border hover:bg-secondary'}`}>
                Pilih Paket
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}