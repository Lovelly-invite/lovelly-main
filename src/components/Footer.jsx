import { Link } from 'react-router-dom';

const productLinks = [
  { to: '/template', label: 'Template' },
  { to: '/#harga', label: 'Harga' },
  { to: '/pesan', label: 'Cara Pesan' },
];
const companyLinks = [
  { to: '/tentang', label: 'Tentang Kami' },
  { to: '/blog', label: 'Blog' },
];

export default function Footer({ studioImage }) {
  return (
    <footer className="relative">
      <div className="relative overflow-hidden">
        {studioImage && (
          <div className="absolute inset-0">
            <img src={studioImage} alt="Lovelly Studio" className="w-full h-full object-cover opacity-20" />
            <div className="absolute inset-0 bg-brown-dark/90" />
          </div>
        )}
        <div className={`relative ${studioImage ? 'text-primary-foreground' : 'bg-brown-dark text-primary-foreground'} py-16 sm:py-20`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8">
              <div>
                <span className="font-display text-3xl italic font-semibold">Lovelly</span>
                <p className="font-body text-sm mt-2 opacity-70">Undangan digital untuk pasangan modern</p>
              </div>
              <div>
                <h4 className="font-body text-xs uppercase tracking-[0.2em] mb-4 opacity-50">Produk</h4>
                {productLinks.map(l => (
                  <Link key={l.to} to={l.to} className="block font-body text-sm py-1.5 opacity-70 hover:opacity-100 transition-opacity">{l.label}</Link>
                ))}
              </div>
              <div>
                <h4 className="font-body text-xs uppercase tracking-[0.2em] mb-4 opacity-50">Perusahaan</h4>
                {companyLinks.map(l => (
                  <Link key={l.to} to={l.to} className="block font-body text-sm py-1.5 opacity-70 hover:opacity-100 transition-opacity">{l.label}</Link>
                ))}
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="font-body text-xs opacity-50">© 2026 Lovelly Studio. All rights reserved.</p>
              <div className="flex gap-6">
                {['Instagram', 'TikTok', 'WhatsApp'].map(s => (
                  <span key={s} className="font-body text-xs opacity-50 hover:opacity-100 cursor-pointer transition-opacity">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}