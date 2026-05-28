import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function CTABanner() {
  return (
    <section className="py-20 sm:py-28 bg-brown-dark text-primary-foreground">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl italic font-light leading-tight">
          Ceritamu Layak Diabadikan dengan Indah
        </h2>
        <p className="font-body text-sm sm:text-base opacity-60 mt-4 max-w-lg mx-auto">
          Bergabung bersama 2.400+ pasangan yang sudah mempercayakan momen spesial mereka ke Lovelly.
        </p>
        <Link to="/pesan"
          className="inline-block mt-8 font-body text-sm bg-gold text-brown-dark px-10 py-4 rounded-full hover:opacity-90 transition-all hover:scale-[1.02] active:scale-[0.98]">
          Buat Undanganmu Sekarang
        </Link>
      </motion.div>
    </section>
  );
}