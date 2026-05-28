import { useEffect } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
}

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: `By accessing or using the services provided by Crex24x7 ("Company," "we," "us," or "our"), including our website, software, APIs, and any related services (collectively, the "Services"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not access or use our Services.\n\nThese Terms constitute a legally binding agreement between you and Crex24x7. We may update these Terms from time to time, and your continued use of the Services after any changes constitutes acceptance of the updated Terms.`,
  },
  {
    title: "2. Description of Services",
    content: `Crex24x7 provides technology solutions including but not limited to custom software development, cloud infrastructure management, data analytics, mobile application development, cybersecurity services, and IT consulting.\n\nWe reserve the right to modify, suspend, or discontinue any part of our Services at any time, with or without notice. We shall not be liable to you or any third party for any modification, suspension, or discontinuation of the Services.`,
  },
  {
    title: "3. User Accounts & Registration",
    content: `To access certain features of our Services, you may be required to create an account. You agree to:\n\n• Provide accurate, current, and complete information during registration.\n• Maintain and promptly update your account information.\n• Keep your password confidential and secure.\n• Accept responsibility for all activities that occur under your account.\n• Notify us immediately of any unauthorized use of your account.\n\nWe reserve the right to suspend or terminate your account if any information provided is inaccurate, misleading, or incomplete, or if you violate any provision of these Terms.`,
  },
  {
    title: "4. Intellectual Property Rights",
    content: `All content, features, and functionality of our Services — including but not limited to text, graphics, logos, icons, images, audio, video, software, and code — are the exclusive property of Crex24x7 or its licensors and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.\n\nYou are granted a limited, non-exclusive, non-transferable, revocable license to access and use the Services for your internal business purposes, subject to these Terms. You may not:\n\n• Copy, modify, or distribute any part of the Services.\n• Reverse engineer, decompile, or disassemble our software.\n• Use our trademarks or branding without prior written consent.\n• Remove any copyright or proprietary notices from our materials.`,
  },
  {
    title: "5. Payment & Billing",
    content: `Certain Services may require payment of fees. You agree to pay all applicable fees as described on our website or in your service agreement. Unless otherwise stated:\n\n• All fees are quoted in US Dollars and are non-refundable.\n• Fees are due upon invoice or as specified in your subscription plan.\n• We may change our fees upon 30 days' prior written notice.\n• Late payments may incur interest at 1.5% per month or the maximum rate permitted by law.\n• You are responsible for all taxes associated with your use of the Services, excluding taxes based on our net income.`,
  },
  {
    title: "6. Acceptable Use Policy",
    content: `You agree not to use our Services to:\n\n• Violate any applicable law, regulation, or third-party rights.\n• Transmit any material that is unlawful, harmful, threatening, abusive, defamatory, or otherwise objectionable.\n• Distribute malware, viruses, or any other harmful code.\n• Attempt to gain unauthorized access to our systems or networks.\n• Interfere with or disrupt the integrity or performance of the Services.\n• Engage in data mining, scraping, or similar data-gathering activities.\n• Impersonate any person or entity or misrepresent your affiliation.\n\nViolation of this policy may result in immediate termination of your account and legal action.`,
  },
  {
    title: "7. Data & Privacy",
    content: `Your use of the Services is also governed by our Privacy Policy, which is incorporated into these Terms by reference. By using the Services, you consent to the collection, use, and sharing of your information as described in our Privacy Policy.\n\nYou retain ownership of any data you submit through our Services. You grant Crex24x7 a limited license to use, process, and store your data solely for the purpose of providing and improving the Services.`,
  },
  {
    title: "8. Service Level Agreement (SLA)",
    content: `For enterprise clients, Crex24x7 offers a Service Level Agreement guaranteeing:\n\n• 99.9% uptime for production environments.\n• Response time of 1 hour for critical issues (Severity 1).\n• Response time of 4 hours for high-priority issues (Severity 2).\n• 24/7/365 monitoring and support.\n\nService credits may be issued for SLA breaches as outlined in your specific service agreement. SLA terms may vary based on your subscription tier.`,
  },
  {
    title: "9. Limitation of Liability",
    content: `TO THE MAXIMUM EXTENT PERMITTED BY LAW, CREX24X7 SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA, GOODWILL, OR BUSINESS OPPORTUNITIES, ARISING OUT OF OR RELATED TO YOUR USE OF THE SERVICES.\n\nOUR TOTAL LIABILITY FOR ANY CLAIMS ARISING UNDER THESE TERMS SHALL NOT EXCEED THE AMOUNT YOU PAID TO US IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM.`,
  },
  {
    title: "10. Indemnification",
    content: `You agree to indemnify, defend, and hold harmless Crex24x7, its officers, directors, employees, agents, and affiliates from and against any claims, liabilities, damages, losses, costs, and expenses (including reasonable attorneys' fees) arising out of or related to:\n\n• Your use of the Services.\n• Your violation of these Terms.\n• Your violation of any third-party rights.\n• Any content you submit through the Services.`,
  },
  {
    title: "11. Termination",
    content: `Either party may terminate these Terms at any time by providing 30 days' written notice. We may also terminate or suspend your access to the Services immediately, without prior notice, if:\n\n• You breach any provision of these Terms.\n• We are required to do so by law.\n• We discontinue the Services.\n\nUpon termination, your right to use the Services will cease immediately. Sections that by their nature should survive termination shall survive, including intellectual property, limitation of liability, indemnification, and dispute resolution.`,
  },
  {
    title: "12. Governing Law & Dispute Resolution",
    content: `These Terms shall be governed by and construed in accordance with the laws of the State of California, United States, without regard to conflict of law principles.\n\nAny dispute arising out of or relating to these Terms shall first be resolved through good-faith negotiation. If the dispute cannot be resolved within 30 days, it shall be submitted to binding arbitration under the rules of the American Arbitration Association (AAA) in San Francisco, California.\n\nNothing in this section shall prevent either party from seeking injunctive or equitable relief in a court of competent jurisdiction.`,
  },
  {
    title: "13. Contact Information",
    content: `If you have any questions about these Terms of Service, please contact us:\n\nCrex24x7\nEmail: legal@crex24x7.com\nPhone: +1 (888) 247-CREX\nAddress: 100 Technology Drive, Suite 400, San Francisco, CA 94105, USA`,
  },
];

export default function TermsOfService({ open, onClose }: Props) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-4xl mx-4 my-6 sm:my-10 max-h-[90vh] overflow-y-auto rounded-3xl bg-dark-light border border-white/[0.08] shadow-2xl shadow-black/50 custom-scrollbar">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-dark-light/95 backdrop-blur-xl border-b border-white/[0.06] px-6 sm:px-10 py-6 flex items-center justify-between rounded-t-3xl">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
                C
              </div>
              <span className="text-lg font-bold text-white">
                crex<span className="text-accent">24x7</span>
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Terms of Service</h2>
            <p className="text-sm text-gray-500 mt-1">Last updated: January 15, 2026</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/[0.1] transition-all shrink-0"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="px-6 sm:px-10 py-8 space-y-8">
          {/* Intro */}
          <div className="p-5 rounded-2xl bg-primary/5 border border-primary/10">
            <p className="text-sm text-gray-300 leading-relaxed">
              Please read these Terms of Service carefully before using the services offered by
              Crex24x7. These Terms govern your access to and use of our platform, products, and
              services. By using our Services, you acknowledge that you have read, understood, and
              agree to be bound by these Terms.
            </p>
          </div>

          {/* Sections */}
          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-3">
                {section.title}
              </h3>
              <div className="text-sm sm:text-base text-gray-400 leading-relaxed whitespace-pre-line">
                {section.content}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-dark-light/95 backdrop-blur-xl border-t border-white/[0.06] px-6 sm:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-b-3xl">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Crex24x7. All rights reserved.
          </p>
          <button
            onClick={onClose}
            className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-primary to-primary-light rounded-xl hover:shadow-lg hover:shadow-primary/30 transition-all"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}
