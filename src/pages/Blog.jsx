import { motion } from 'framer-motion';

const posts = [
  { title: '10 Tips Memilih Undangan Digital yang Sempurna', excerpt: 'Panduan lengkap untuk pasangan modern yang ingin undangan digital elegan dan berkesan.', date: 'Mei 2026', category: 'Tips' },
  { title: 'Inspirasi Tema Pernikahan 2026', excerpt: 'Dari rustic garden hingga modern minimalis, temukan tema yang mencerminkan kepribadian kalian.', date: 'April 2026', category: 'Inspirasi' },
  { title: 'Cara Membagikan Undangan Digital ke 500+ Tamu', excerpt: 'Strategi efektif untuk memastikan semua tamu menerima undanganmu tepat waktu.', date: 'Maret 2026', category: 'Tutorial' },
  { title: 'Amplop Digital: Trend Baru yang Praktis', excerpt: 'Mengapa semakin banyak pasangan beralih ke amplop digital dan bagaimana cara kerjanya.', date: 'Februari 2026', category: 'Trend' },
];

export default function Blog() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="font-body text-xs uppercase tracking-[0.25em] text-gold mb-3">Blog</p>
          <h1 className="font-display text-4xl sm:text-5xl italic font-light">Jurnal Lovelly</h1>
          <p className="font-body text-sm text-muted-foreground mt-4">Tips, inspirasi, dan cerita seputar pernikahan</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {posts.map((p, i) => (
            <motion.article key={p.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="bg-card border border-border/50 rounded-xl p-6 hover:shadow-md transition-all hover:-translate-y-0.5 cursor-pointer">
              <span className="font-body text-[10px] uppercase tracking-wider text-gold">{p.category}</span>
              <h2 className="font-display text-lg italic font-semibold mt-2 mb-2">{p.title}</h2>
              <p className="font-body text-xs text-muted-foreground leading-relaxed">{p.excerpt}</p>
              <span className="font-body text-[10px] text-muted-foreground mt-4 block">{p.date}</span>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}