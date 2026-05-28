import { motion } from 'framer-motion';
import { Palette, FileEdit, CreditCard, Send } from 'lucide-react';

const steps = [
  { icon: Palette, num: '01', title: 'Pilih Template', desc: 'Jelajahi 50+ desain cantik sesuai gaya kamu' },
  { icon: FileEdit, num: '02', title: 'Isi Data', desc: 'Nama, tanggal, lokasi, foto — semua mudah diisi' },
  { icon: CreditCard, num: '03', title: 'Bayar & Konfirmasi', desc: 'Transfer atau QRIS, harga transparan tanpa biaya tersembunyi' },
  { icon: Send, num: '04', title: 'Sebar Undangan', desc: 'Link aktif langsung, bagikan ke semua tamu' },
];

export default function HowItWorks() {
  return (
    <section id="cara-kerja" className="py-20 sm:py-28 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="font-body text-xs uppercase tracking-[0.25em] text-gold mb-3">Cara Kerja</p>
          <h2 className="font-display text-3xl sm:text-4xl italic font-light">Empat Langkah Menuju Undangan Impian</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <motion.div key={s.num} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 mb-5">
                <s.icon className="h-6 w-6 text-gold" />
              </div>
              <span className="block font-display text-xs text-gold mb-2">{s.num}</span>
              <h3 className="font-body text-sm font-semibold mb-2">{s.title}</h3>
              <p className="font-body text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}