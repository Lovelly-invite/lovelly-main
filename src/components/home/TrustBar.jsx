import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 2400, suffix: '+', label: 'Pasangan Puas' },
  { value: 50, suffix: '+', label: 'Template' },
  { value: 4.9, suffix: '★', label: 'Rating', decimal: true },
  { value: 30, suffix: ' mnt', label: 'Proses', prefix: '<' },
];

function AnimatedNumber({ value, decimal, prefix, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const duration = 1500;
        const start = Date.now();
        const tick = () => {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(decimal ? +(eased * value).toFixed(1) : Math.floor(eased * value));
          if (progress < 1) requestAnimationFrame(tick);
        };
        tick();
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, decimal]);

  return (
    <span ref={ref} className="font-display text-3xl sm:text-4xl italic font-semibold text-primary-foreground">
      {prefix}{count}{suffix}
    </span>
  );
}

export default function TrustBar() {
  return (
    <section className="bg-brown-dark py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {stats.map(s => (
            <div key={s.label}>
              <AnimatedNumber {...s} />
              <p className="font-body text-xs sm:text-sm text-primary-foreground/60 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}