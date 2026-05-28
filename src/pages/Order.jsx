import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Upload } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { OrderService } from '@/api/base44Client';

const STEPS = ['Pilih Paket', 'Isi Data', 'Review & Bayar', 'Konfirmasi'];

const PACKAGES = [
  { id: 'basic',    name: 'Bunga Awal',         price: 75000,  desc: 'Undangan sederhana dan elegan' },
  { id: 'standard', name: 'Standard Elegance',   price: 125000, desc: 'Fitur lengkap untuk momen spesial', popular: true },
  { id: 'grand',    name: 'Grand Lovely',         price: 300000, desc: 'Pengalaman paling mewah & full service' },
];

const WA_NUMBER = '62895637368893';

function formatPrice(n) {
  return 'Rp ' + Number(n).toLocaleString('id-ID');
}

export default function Order() {
  const [step, setStep]               = useState(0);
  const [pkg, setPkg]                 = useState(null);
  const [form, setForm]               = useState({ groomName: '', brideName: '', date: '', venue: '', message: '' });
  const [photoPreview, setPhotoPreview] = useState(null);
  const [orderId, setOrderId]         = useState(null);

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    // Validasi ukuran file ekstra (maksimal 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('Ukuran file terlalu besar. Maksimal 10MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = ev => setPhotoPreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  const next = () => {
    if (step === 0 && !pkg) { 
      toast.error('Pilih paket terlebih dahulu'); 
      return; 
    }
    if (step === 1 && (!form.groomName || !form.brideName || !form.date)) {
      toast.error('Lengkapi data undangan (nama & tanggal wajib diisi)');
      return;
    }
    if (step === 2) {
      const pkgData = PACKAGES.find(p => p.id === pkg);
      
      try {
        const order = OrderService.create({
          groom_name:    form.groomName,
          bride_name:    form.brideName,
          package:       pkg,
          price:         pkgData.price,
          event_date:    form.date,
          venue:         form.venue,
          message:       form.message,
          template_name: 'Belum dipilih',
        });
        
        if (order && order.id) {
          setOrderId(order.id);

          // Membangun format teks pesan WhatsApp secara rapi
          const waMsg = encodeURIComponent(
            `Halo Lovelly Studio! 🌸\n\n` +
            `Saya ingin memesan undangan digital:\n\n` +
            `📦 Paket: ${pkgData.name} (${formatPrice(pkgData.price)})\n` +
            `💑 Pengantin: ${form.groomName} & ${form.brideName}\n` +
            `📅 Tanggal: ${form.date}\n` +
            `📍 Lokasi: ${form.venue || '-'}\n` +
            `🔖 ID Pesanan: #${order.id}\n\n` +
            `Mohon informasi rekening untuk pembayaran. Terima kasih!`
          );
          
          window.open(`https://wa.me/${WA_NUMBER}?text=${waMsg}`, '_blank', 'noopener,noreferrer');
        } else {
          toast.error('Gagal membuat ID pesanan. Silakan coba lagi.');
          return;
        }
      } catch (err) {
        console.error(err);
        toast.error('Terjadi kesalahan pada server pemesanan.');
        return;
      }
    }
    setStep(s => Math.min(s + 1, 3));
  };

  const selectedPkg = PACKAGES.find(p => p.id === pkg);

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="font-body text-xs uppercase tracking-[0.25em] text-gold mb-3">Mulai Sekarang</p>
          <h1 className="font-display text-4xl italic font-light">Buat Undanganmu</h1>
        </div>

        {/* Progress steps */}
        <div className="flex items-center justify-between mb-12 max-w-lg mx-auto">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-body text-xs transition-all ${i <= step ? 'bg-brown-dark text-white' : 'bg-secondary text-muted-foreground'}`}>
                {i < step ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              <span className="font-body text-xs text-muted-foreground hidden sm:block">{s}</span>
              {i < STEPS.length - 1 && <div className={`w-8 sm:w-12 h-px mx-1 ${i < step ? 'bg-brown-dark' : 'bg-border'}`} />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>

            {/* Step 0 — Pilih Paket */}
            {step === 0 && (
              <div className="grid gap-4">
                {PACKAGES.map(p => (
                  <button key={p.id} type="button" onClick={() => setPkg(p.id)}
                    className={`text-left p-6 rounded-xl border transition-all ${pkg === p.id ? 'border-gold bg-gold/5 ring-1 ring-gold' : 'border-border/50 bg-card hover:border-gold/50'}`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-display text-lg italic font-semibold">{p.name}</h3>
                        <p className="font-body text-xs text-muted-foreground mt-1">{p.desc}</p>
                      </div>
                      <span className="font-display text-xl italic text-gold">{formatPrice(p.price)}</span>
                    </div>
                    {p.popular && <span className="inline-block mt-3 font-body text-[10px] uppercase tracking-wider bg-gold/15 text-gold px-3 py-1 rounded-full">Paling Populer</span>}
                  </button>
                ))}
              </div>
            )}

            {/* Step 1 — Isi Data */}
            {step === 1 && (
              <div className="space-y-6 bg-card border border-border/50 rounded-xl p-6 sm:p-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <Label className="font-body text-xs mb-2 block">Nama Pengantin Pria *</Label>
                    <Input value={form.groomName} onChange={e => setForm({...form, groomName: e.target.value})} placeholder="Ahmad" className="font-body text-sm" />
                  </div>
                  <div>
                    <Label className="font-body text-xs mb-2 block">Nama Pengantin Wanita *</Label>
                    <Input value={form.brideName} onChange={e => setForm({...form, brideName: e.target.value})} placeholder="Siti" className="font-body text-sm" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <Label className="font-body text-xs mb-2 block">Tanggal Acara *</Label>
                    <Input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} className="font-body text-sm" />
                  </div>
                  <div>
                    <Label className="font-body text-xs mb-2 block">Lokasi</Label>
                    <Input value={form.venue} onChange={e => setForm({...form, venue: e.target.value})} placeholder="Hotel Grand Ballroom" className="font-body text-sm" />
                  </div>
                </div>
                <div>
                  <Label className="font-body text-xs mb-2 block">Pesan untuk Tamu (opsional)</Label>
                  <textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})} rows={3}
                    className="w-full font-body text-sm border border-input bg-transparent px-3 py-2 rounded-md focus:outline-none focus:ring-1 focus:ring-gold resize-none text-card-foreground"
                    placeholder="Tanpa mengurangi rasa hormat..." />
                </div>
                <div>
                  <Label className="font-body text-xs mb-2 block">Foto Prewedding (opsional)</Label>
                  <label className="flex flex-col items-center justify-center w-full border-2 border-dashed border-border rounded-xl p-6 cursor-pointer hover:border-gold transition-colors">
                    {photoPreview ? (
                      <img src={photoPreview} alt="preview" className="max-h-40 rounded-lg object-cover" />
                    ) : (
                      <>
                        <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                        <span className="font-body text-xs text-muted-foreground">Klik untuk upload foto</span>
                        <span className="font-body text-[10px] text-muted-foreground/60 mt-1">JPG, PNG, WEBP maks 10MB</span>
                      </>
                    )}
                    <input type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
                  </label>
                </div>
              </div>
            )}

            {/* Step 2 — Review & Bayar */}
            {step === 2 && selectedPkg && (
              <div className="bg-card border border-border/50 rounded-xl p-6 sm:p-8 space-y-6">
                <h3 className="font-display text-xl italic font-semibold">Ringkasan Pesanan</h3>
                {photoPreview && <img src={photoPreview} alt="Foto" className="w-full max-h-48 object-cover rounded-xl" />}
                <div className="space-y-3 font-body text-sm">
                  {[
                    ['Paket', selectedPkg.name],
                    ['Pengantin', `${form.groomName} & ${form.brideName}`],
                    ['Tanggal', form.date],
                    form.venue && ['Lokasi', form.venue],
                  ].filter(Boolean).map(([label, val]) => (
                    <div key={label} className="flex justify-between">
                      <span className="text-muted-foreground">{label}</span>
                      <span className="text-right max-w-[60%]">{val}</span>
                    </div>
                  ))}
                  <div className="border-t border-border pt-3 flex justify-between font-semibold">
                    <span>Total</span>
                    <span className="font-display text-lg italic text-gold">{formatPrice(selectedPkg.price)}</span>
                  </div>
                </div>
                <div className="bg-secondary/50 rounded-lg p-4 space-y-1">
                  <p className="font-body text-xs font-medium">Metode Pembayaran:</p>
                  <p className="font-body text-xs text-muted-foreground">Transfer Bank (BCA, Mandiri, BRI) atau QRIS</p>
                  <p className="font-body text-xs text-muted-foreground">Detail rekening akan dikirim via WhatsApp setelah konfirmasi pesanan.</p>
                </div>
              </div>
            )}

            {/* Step 3 — Konfirmasi */}
            {step === 3 && (
              <div className="text-center bg-card border border-border/50 rounded-xl p-8 sm:p-12">
                <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
                  <Check className="h-8 w-8 text-green-500" />
                </div>
                <h3 className="font-display text-2xl italic font-semibold mb-2">Pesanan Diterima!</h3>
                {orderId && <p className="font-body text-xs text-muted-foreground mb-2">ID Pesanan: #{orderId}</p>}
                <p className="font-body text-sm text-muted-foreground max-w-md mx-auto">
                  WhatsApp sudah terbuka secara otomatis. Silakan kirim pesannya dan lanjutkan ke pembayaran.
                  Tim Lovelly Studio akan merespons dalam <strong>10 menit</strong>.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
                  <a href="/" className="font-body text-sm border border-border px-6 py-3 rounded-full hover:bg-secondary transition-colors text-card-foreground flex items-center justify-center">
                    Kembali ke Beranda
                  </a>
                  <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer"
                    className="font-body text-sm bg-green-500 text-white px-6 py-3 rounded-full hover:opacity-90 transition-opacity flex items-center justify-center">
                    Buka WhatsApp
                  </a>
                </div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>

        {step < 3 && (
          <div className="flex justify-between mt-8">
            {step > 0 ? (
              <Button variant="ghost" type="button" onClick={() => setStep(s => s - 1)} className="font-body text-sm gap-2">
                <ChevronLeft className="h-4 w-4" /> Kembali
              </Button>
            ) : <div />}
            <Button onClick={next} type="button"
              className="font-body text-sm bg-brown-dark text-white rounded-full px-8 gap-2 hover:opacity-90">
              {step === 2 ? 'Konfirmasi & Buka WhatsApp' : 'Lanjut'} <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}