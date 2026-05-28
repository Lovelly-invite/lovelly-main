import { motion } from 'framer-motion';
import { UserCheck, ClipboardList, MapPin, Music, Image, Gift } from 'lucide-react';

const features = [
  { icon: UserCheck, title: 'Nama Tamu di Layar', desc: 'Setiap tamu disambut personal dengan namanya' },
  { icon: ClipboardList, title: 'RSVP Otomatis', desc: 'Tamu konfirmasi kehadiran langsung dari undangan' },
  { icon: MapPin, title: 'Peta Lokasi Interaktif', desc: 'Navigasi langsung ke lokasi acara' },
  { icon: Music, title: 'Musik Latar', desc: 'Lagu pilihan menemani tamu membuka undangan' },
  { icon: Image, title: 'Galeri Foto & Video', desc: 'Tampilkan momen prewedding terbaik kalian' },
  { icon: Gift, title: 'Amplop Digital', desc: 'Terima angpao online dengan mudah dan aman' },
];

export default function Features() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="font-body text-xs uppercase tracking-[0.25em] text-gold mb-3">Fitur Unggulan</p>
          <h2 className="font-display text-3xl sm:text-4xl italic font-light">Semua yang Kamu Butuhkan</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="flex gap-4 p-5 rounded-xl bg-card border border-border/50 hover:shadow-md transition-all hover:-translate-y-0.5">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                <f.icon className="h-5 w-5 text-gold" />
              </div>
              <div>
                <h3 className="font-body text-sm font-semibold mb-1">{f.title}</h3>
                <p className="font-body text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}