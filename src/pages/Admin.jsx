import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Package, Clock, CheckCircle, RefreshCw, LogOut, Lock } from 'lucide-react';
import { OrderService, AdminAuth } from '@/api/base44Client';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const STATUS_LABELS = { pending: 'Menunggu', processing: 'Diproses', done: 'Selesai' };
const STATUS_COLORS = {
  pending:    'bg-amber-100 text-amber-700',
  processing: 'bg-blue-100 text-blue-700',
  done:       'bg-green-100 text-green-700',
};
const PKG_LABELS = { basic: 'Bunga Awal', standard: 'Standard Elegance', grand: 'Grand Lovely' };
const NEXT_STATUS = { pending: 'processing', processing: 'done' };

function formatPrice(n) { return 'Rp ' + Number(n).toLocaleString('id-ID'); }

// ── Login screen ─────────────────────────────────────────────────────────────
function AdminLogin({ onSuccess }) {
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');

  const handleLogin = () => {
    if (AdminAuth.login(pw)) {
      onSuccess();
    } else {
      setErr('Password salah. Coba lagi.');
      setPw('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-card border border-border/50 rounded-2xl p-8 space-y-6">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-brown-dark/10 flex items-center justify-center mx-auto mb-4">
            <Lock className="h-5 w-5 text-brown-dark" />
          </div>
          <h1 className="font-display text-2xl italic font-light">Admin Lovelly</h1>
          <p className="font-body text-xs text-muted-foreground mt-1">Masukkan password untuk melanjutkan</p>
        </div>
        {err && <p className="font-body text-xs text-red-500 text-center">{err}</p>}
        <div className="space-y-3">
          <Input
            type="password"
            placeholder="Password"
            value={pw}
            onChange={e => setPw(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
            className="font-body text-sm"
            autoFocus
          />
          <Button onClick={handleLogin} className="w-full bg-brown-dark text-primary-foreground font-body text-sm rounded-full">
            Masuk
          </Button>
        </div>
      </div>
    </div>
  );
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
export default function Admin() {
  const [authed, setAuthed]   = useState(AdminAuth.isAuthed());
  const [orders, setOrders]   = useState([]);

  const reload = () => setOrders(OrderService.list());

  useEffect(() => { if (authed) reload(); }, [authed]);

  if (!authed) return <AdminLogin onSuccess={() => { setAuthed(true); reload(); }} />;

  const stats = {
    total:      orders.length,
    pending:    orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => o.status === 'processing').length,
    done:       orders.filter(o => o.status === 'done').length,
    revenue:    orders.filter(o => o.status !== 'pending').reduce((s, o) => s + (o.price || 0), 0),
  };

  const updateStatus = (id, status) => {
    OrderService.update(id, { status });
    reload();
    toast.success(`Status diperbarui → ${STATUS_LABELS[status]}`);
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex justify-between items-end">
          <div>
            <p className="font-body text-xs uppercase tracking-[0.25em] text-gold mb-2">Dashboard</p>
            <h1 className="font-display text-4xl italic font-light">Admin Lovelly</h1>
          </div>
          <button onClick={() => { AdminAuth.logout(); setAuthed(false); }}
            className="flex items-center gap-2 font-body text-xs text-muted-foreground hover:text-foreground transition-colors">
            <LogOut className="h-4 w-4" /> Keluar
          </button>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Total Pesanan', value: stats.total,      icon: Package },
            { label: 'Menunggu',      value: stats.pending,    icon: Clock },
            { label: 'Diproses',      value: stats.processing, icon: RefreshCw },
            { label: 'Selesai',       value: stats.done,       icon: CheckCircle },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="bg-card border border-border/50 rounded-xl p-5">
              <s.icon className="h-5 w-5 text-gold mb-3" />
              <p className="font-display text-3xl italic font-semibold">{s.value}</p>
              <p className="font-body text-xs text-muted-foreground mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Orders table */}
        <div className="bg-card border border-border/50 rounded-xl overflow-hidden">
          <div className="p-5 border-b border-border/50 flex justify-between items-center">
            <h2 className="font-body text-sm font-semibold">Daftar Pesanan</h2>
            <span className="font-display text-sm italic text-gold">Pendapatan: {formatPrice(stats.revenue)}</span>
          </div>

          {orders.length === 0 ? (
            <div className="p-12 text-center">
              <p className="font-body text-sm text-muted-foreground">Belum ada pesanan masuk</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/50">
                    {['Pengantin', 'Paket', 'Harga', 'Tanggal', 'Status', 'Aksi'].map(h => (
                      <th key={h} className="text-left px-5 py-3 font-body text-xs text-muted-foreground uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o, i) => (
                    <motion.tr key={o.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                      className="border-b border-border/30 hover:bg-secondary/20 transition-colors">
                      <td className="px-5 py-4">
                        <p className="font-body text-sm font-medium">{o.groom_name} & {o.bride_name}</p>
                        <p className="font-body text-xs text-muted-foreground">#{o.id}</p>
                      </td>
                      <td className="px-5 py-4 font-body text-xs">{PKG_LABELS[o.package] || o.package}</td>
                      <td className="px-5 py-4 font-display text-sm italic text-gold">{formatPrice(o.price)}</td>
                      <td className="px-5 py-4 font-body text-xs text-muted-foreground">{o.event_date || '-'}</td>
                      <td className="px-5 py-4">
                        <span className={`font-body text-[10px] uppercase tracking-wider px-3 py-1 rounded-full ${STATUS_COLORS[o.status] || 'bg-secondary text-muted-foreground'}`}>
                          {STATUS_LABELS[o.status] || o.status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        {NEXT_STATUS[o.status] && (
                          <button onClick={() => updateStatus(o.id, NEXT_STATUS[o.status])}
                            className="font-body text-xs text-foreground border border-border px-3 py-1.5 rounded-full hover:bg-secondary transition-colors">
                            → {STATUS_LABELS[NEXT_STATUS[o.status]]}
                          </button>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
