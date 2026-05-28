import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  { q: 'Undangan aktif berapa lama?', a: 'Undangan digital Lovelly aktif 24/7 selama 1 tahun atau jangka waktu yang disepakati, jadi tamu bisa mengakses kapan saja.' },
  { q: 'Bisa edit data setelah bayar?', a: 'Tentu! Setiap paket sudah termasuk revisi. Paket Basic 1x revisi, Standard 3x, dan Grand unlimited revisi.' },
  { q: 'Berapa lama proses pembuatan?', a: 'Undangan akan aktif dalam waktu kurang dari 30 menit* setelah data lengkap dan pembayaran dikonfirmasi.' },
  { q: 'Bagaimana cara bayar?', a: 'Kami menerima Transfer Bank (BCA, Mandiri, BRI) dan QRIS. Pembayaran mudah dan aman.' },
  { q: 'Apakah ada garansi revisi?', a: 'Ya! Setiap paket sudah termasuk revisi gratis. Revisi tambahan tersedia sebagai add-on.' },
  { q: 'Bisa custom desain sendiri?', a: 'Saat ini kami menyediakan 50+ template siap pakai. Untuk custom desain, silakan hubungi tim kami via WhatsApp.' },
];

export default function FAQ() {
  return (
    <section className="py-20 sm:py-28 bg-secondary/30">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="font-body text-xs uppercase tracking-[0.25em] text-gold mb-3">FAQ</p>
          <h2 className="font-display text-3xl sm:text-4xl italic font-light">Pertanyaan yang Sering Ditanyakan</h2>
        </div>
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="bg-card border border-border/50 rounded-xl px-5 overflow-hidden">
              <AccordionTrigger className="font-body text-sm font-medium py-4 hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="font-body text-sm text-muted-foreground leading-relaxed pb-4">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}