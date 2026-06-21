interface FooterProps {
  onOpenTerms: () => void;
  onOpenPrivacy: () => void;
}

const footerLinks = {
  Product: ["Features", "Pricing", "Integrations", "Changelog"],
  Company: ["About", "Careers", "Blog", "Press"],
  Resources: ["Documentation", "API Reference", "Community", "Support"],
};

const legalLinks = [
  { label: "Privacy Policy", action: "privacy" },
  { label: "Terms of Service", action: "terms" },
  { label: "Cookie Policy", action: null },
  { label: "GDPR", action: null },
];

export default function Footer({ onOpenTerms, onOpenPrivacy }: FooterProps) {
  return (
    <footer className="relative bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-4">
              <img
                src="/apex-logo.png"
                alt="ApeX Enterprise Logo"
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </a>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Empowering businesses with cutting-edge technology solutions around the clock.
            </p>
            <div className="flex items-center gap-3">
              {[
                <svg key="tw" className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>,
                <svg key="li" className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>,
                <svg key="gh" className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>,
              ].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.1] transition-all"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Regular Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-sm font-semibold text-white mb-4">{heading}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Legal Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => {
                      if (link.action === "privacy") onOpenPrivacy();
                      else if (link.action === "terms") onOpenTerms();
                    }}
                    className="text-sm text-slate-400 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Official Address Section */}
        <div className="mt-12 p-6 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-5 flex items-center gap-2">
            <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Official Address of Enterprise
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            <div className="flex flex-col gap-1">
              <span className="text-slate-500 text-xs uppercase tracking-wider">Name of Premises / Building</span>
              <span className="text-slate-200 font-medium">ApeX Enterprise</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-slate-500 text-xs uppercase tracking-wider">Flat / Door / Block No.</span>
              <span className="text-slate-200 font-medium">3</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-slate-500 text-xs uppercase tracking-wider">Block</span>
              <span className="text-slate-200 font-medium">H Block</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-slate-500 text-xs uppercase tracking-wider">Village / Town</span>
              <span className="text-slate-200 font-medium">Krishna Nagar</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-slate-500 text-xs uppercase tracking-wider">Road / Street / Lane</span>
              <span className="text-slate-200 font-medium">Khureji Khas</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-slate-500 text-xs uppercase tracking-wider">City</span>
              <span className="text-slate-200 font-medium">New Delhi</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-slate-500 text-xs uppercase tracking-wider">State</span>
              <span className="text-slate-200 font-medium">Delhi</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-slate-500 text-xs uppercase tracking-wider">District &amp; Pin</span>
              <span className="text-slate-200 font-medium">East, Pin 110051</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-slate-500 text-xs uppercase tracking-wider">Mobile</span>
              <a href="tel:9643722051" className="text-accent font-medium hover:text-accent-light transition-colors">9643722051</a>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-slate-500 text-xs uppercase tracking-wider">Email</span>
              <a href="mailto:usework877@gmail.com" className="text-accent font-medium hover:text-accent-light transition-colors">usework877@gmail.com</a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} ApeX Enterprise. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              onClick={onOpenPrivacy}
              className="text-sm text-slate-500 hover:text-accent transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span className="text-slate-700">|</span>
            <button
              onClick={onOpenTerms}
              className="text-sm text-slate-500 hover:text-accent transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
