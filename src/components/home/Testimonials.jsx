import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  { name: 'Rina & Adi', city: 'Jakarta', month: 'Maret 2026', text: 'Undangan digitalnya cantik banget! Tamu-tamu kami semua bilang keren. Prosesnya juga super cepat.' },
  { name: 'Dita & Fajar', city: 'Bandung', month: 'Januari 2026', text: 'Awalnya ragu pesan online, tapi hasilnya melampaui ekspektasi. Fitur RSVP-nya sangat membantu!' },
  { name: 'Sari & Budi', city: 'Surabaya', month: 'Februari 2026', text: 'Harga terjangkau tapi kualitasnya premium. Tim Lovelly juga sangat responsif dan ramah.' },
  { name: 'Maya & Rizky', city: 'Yogyakarta', month: 'April 2026', text: 'Desainnya elegan dan modern. Kami sangat puas dengan hasilnya. Recommended banget!' },
];

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="font-body text-xs uppercase tracking-[0.25em] text-gold mb-3">Testimoni</p>
          <h2 className="font-display text-3xl sm:text-4xl italic font-light">Kata Mereka tentang Lovelly</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="bg-card border border-border/50 rounded-xl p-6 hover:shadow-md transition-all">
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, j) => <Star key={j} className="h-3.5 w-3.5 fill-gold text-gold" />)}
              </div>
              <p className="font-body text-sm italic text-muted-foreground leading-relaxed mb-4">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gold/15 flex items-center justify-center">
                  <span className="font-display text-sm italic text-gold">{t.name[0]}</span>
                </div>
                <div>
                  <p className="font-body text-xs font-semibold">{t.name}</p>
                  <p className="font-body text-[10px] text-muted-foreground">{t.city} · {t.month}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}