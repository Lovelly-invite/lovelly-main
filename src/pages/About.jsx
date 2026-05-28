import { motion } from 'framer-motion';
import { Heart, Zap, Shield } from 'lucide-react';

const values = [
  { icon: Heart, title: 'Cantik', desc: 'Setiap desain dibuat dengan perhatian penuh pada detail dan estetika.' },
  { icon: Zap, title: 'Cepat', desc: 'Undangan siap sebar dalam hitungan menit, bukan hari.' },
  { icon: Shield, title: 'Terpercaya', desc: 'Dipercaya oleh 2.400+ pasangan di seluruh Indonesia.' },
];

export default function About() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="font-body text-xs uppercase tracking-[0.25em] text-gold mb-3">Tentang Kami</p>
          <h1 className="font-display text-4xl sm:text-5xl italic font-light">Lovelly Studio</h1>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border/50 rounded-2xl p-8 sm:p-12 mb-16">
          <p className="font-body text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
            Lovelly Studio lahir dari keyakinan sederhana: setiap pasangan layak mendapatkan undangan pernikahan yang indah, tanpa harus mengorbankan anggaran.
          </p>
          <p className="font-body text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
            Kami percaya bahwa undangan adalah kesan pertama dari hari paling spesial dalam hidupmu. Karena itu, kami menggabungkan desain premium dengan teknologi modern untuk menciptakan undangan digital yang tidak hanya cantik, tapi juga mudah dibagikan dan ramah lingkungan.
          </p>
          <p className="font-body text-sm sm:text-base text-muted-foreground leading-relaxed">
            Dengan lebih dari 50 template eksklusif dan tim desainer berpengalaman, kami siap membantu mewujudkan undangan impianmu — mulai dari yang simpel hingga yang paling mewah.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }}
              className="text-center p-6">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold/10 mb-4">
                <v.icon className="h-6 w-6 text-gold" />
              </div>
              <h3 className="font-display text-lg italic font-semibold mb-2">{v.title}</h3>
              <p className="font-body text-xs text-muted-foreground leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}