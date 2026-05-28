import { Link } from 'react-router-dom';

export default function PageNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <p className="font-body text-xs uppercase tracking-[0.25em] text-gold mb-4">404</p>
        <h1 className="font-display text-5xl italic font-light mb-4">Halaman tidak ditemukan</h1>
        <p className="font-body text-sm text-muted-foreground mb-8">
          Halaman yang kamu cari tidak ada atau sudah dipindahkan.
        </p>
        <Link to="/" className="font-body text-sm bg-brown-dark text-primary-foreground px-8 py-3 rounded-full hover:opacity-90 transition-all">
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
