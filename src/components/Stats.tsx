import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 500, suffix: "+", label: "Clients Worldwide" },
  { value: 99.9, suffix: "%", label: "Uptime Guarantee" },
  { value: 200, suffix: "+", label: "Expert Engineers" },
  { value: 30, suffix: "+", label: "Global Regions" },
];

function AnimatedCounter({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const isDecimal = target % 1 !== 0;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(isDecimal ? parseFloat(start.toFixed(1)) : Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [active, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="stats" className="relative py-24 sm:py-32 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent" />

      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-indigo-50 via-cyan-50 to-indigo-50 rounded-full blur-[100px]" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${visible ? "animate-fade-in-up" : "opacity-0"}`}>
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent bg-cyan-50 rounded-full mb-4">
            Our Impact
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
            Numbers That{" "}
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              Speak
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`text-center p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all duration-300 hover:-translate-y-1 ${
                visible ? "animate-count-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                <AnimatedCounter target={s.value} suffix={s.suffix} active={visible} />
              </div>
              <p className="text-sm sm:text-base text-slate-500 font-medium">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonial */}
        <div className={`mt-20 max-w-3xl mx-auto text-center ${visible ? "animate-fade-in-up animation-delay-800" : "opacity-0"}`}>
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-indigo-50 to-cyan-50 border border-indigo-100 shadow-sm">
            <svg className="w-10 h-10 text-indigo-300 mx-auto mb-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed italic">
              "ApeX Enterprise transformed our entire digital infrastructure. Their team delivered a
              solution that reduced our operational costs by 40% while improving performance
              tenfold. Truly world-class service."
            </p>
            <div className="mt-6">
              <p className="text-slate-800 font-semibold">Sarah Mitchell</p>
              <p className="text-sm text-slate-400">CTO, TechNova Inc.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
