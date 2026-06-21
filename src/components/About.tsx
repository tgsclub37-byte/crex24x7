import { useEffect, useRef, useState } from "react";

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Lightning Fast",
    desc: "Optimized performance with sub-second response times across all platforms.",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Enterprise Security",
    desc: "Bank-grade encryption and security protocols to protect your data 24/7.",
    color: "text-cyan-600",
    bg: "bg-cyan-50",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Global Reach",
    desc: "Deployed across 30+ regions worldwide for minimal latency everywhere.",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: "24/7 Support",
    desc: "Round-the-clock dedicated support from our expert engineering team.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-white overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent" />
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-50 rounded-full blur-[100px]" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div className={`${visible ? "animate-slide-in-left" : "opacity-0"}`}>
            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent bg-cyan-50 rounded-full mb-4">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
              We Build the{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Technology
              </span>{" "}
              That Drives Growth
            </h2>
            <p className="mt-6 text-slate-500 text-lg leading-relaxed">
              At ApeX Enterprise, we combine deep expertise in software engineering,
              cloud infrastructure, and data analytics to deliver solutions that
              scale with your ambitions. Our team of 200+ engineers works
              around the clock to ensure your digital ecosystem runs flawlessly.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <a
                href="#services"
                className="px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-primary to-primary-light rounded-lg hover:shadow-lg hover:shadow-primary/30 transition-all duration-200 hover:-translate-y-0.5"
              >
                Our Services
              </a>
              <a
                href="#contact"
                className="px-6 py-3 text-sm font-semibold text-slate-600 hover:text-primary border border-slate-200 hover:border-indigo-200 rounded-lg transition-all hover:bg-indigo-50"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* Right: Feature cards */}
          <div className={`grid sm:grid-cols-2 gap-4 ${visible ? "animate-slide-in-right" : "opacity-0"}`}>
            {features.map((f, i) => (
              <div
                key={f.title}
                className="group p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className={`w-12 h-12 rounded-xl ${f.bg} flex items-center justify-center ${f.color} mb-4`}>
                  {f.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
