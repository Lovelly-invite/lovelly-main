import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TemplatePreviewModal({ template, onClose }) {
  if (!template) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          onClick={e => e.stopPropagation()}
          className="bg-background rounded-2xl overflow-hidden shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col sm:flex-row"
        >
          <div className="sm:w-1/2 aspect-[3/4] sm:aspect-auto overflow-hidden">
            <img src={template.img} alt={template.name} className="w-full h-full object-cover" />
          </div>
          <div className="sm:w-1/2 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <button onClick={onClose} className="ml-auto flex justify-end mb-4">
                <X className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors" />
              </button>
              {template.popular && (
                <span className="font-body text-[10px] uppercase tracking-wider bg-gold/15 text-gold px-3 py-1 rounded-full">Populer</span>
              )}
              <h2 className="font-display text-2xl italic font-semibold mt-3">{template.name}</h2>
              <p className="font-body text-xs text-muted-foreground mt-1">{template.category}</p>
              <div className="mt-6 space-y-2">
                {['Nama Tamu Personal', 'RSVP Otomatis', 'Peta Lokasi', 'Musik Latar', 'Mobile-friendly'].map(f => (
                  <div key={f} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-gold flex-shrink-0" />
                    <span className="font-body text-xs text-muted-foreground">{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8">
              <p className="font-display text-2xl italic text-gold mb-4">{template.price}</p>
              <Link to="/pesan" onClick={onClose}
                className="block text-center font-body text-sm bg-brown-dark text-primary-foreground py-3 rounded-full hover:opacity-90 transition-opacity">
                Pesan Sekarang
              </Link>
              <button onClick={onClose} className="block w-full text-center font-body text-xs text-muted-foreground mt-3 hover:text-foreground transition-colors">
                Kembali ke Galeri
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}