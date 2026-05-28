import { useEffect } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
}

const sections = [
  {
    title: "1. Information We Collect",
    content: `We collect information to provide, improve, and personalize our Services. The types of information we collect include:`,
    subsections: [
      {
        subtitle: "a) Personal Information",
        text: `When you create an account, contact us, or use our Services, we may collect:\n\n• Full name, email address, and phone number.\n• Company name, job title, and business address.\n• Billing information including credit card details (processed securely via third-party payment processors).\n• Government-issued identification (for identity verification, when required).`,
      },
      {
        subtitle: "b) Usage Data",
        text: `We automatically collect information about how you interact with our Services:\n\n• IP address, browser type, and operating system.\n• Pages visited, features used, and time spent on the platform.\n• Referring URLs and search terms.\n• Device information including device ID and screen resolution.`,
      },
      {
        subtitle: "c) Cookies & Tracking Technologies",
        text: `We use cookies, web beacons, and similar technologies to:\n\n• Remember your preferences and settings.\n• Analyze traffic and usage patterns.\n• Deliver targeted advertisements.\n• Improve platform performance and security.\n\nYou can manage cookie preferences through your browser settings. Please note that disabling certain cookies may affect the functionality of our Services.`,
      },
      {
        subtitle: "d) Third-Party Data",
        text: `We may receive information about you from third-party sources, including:\n\n• Business partners and integration providers.\n• Social media platforms (if you link your accounts).\n• Publicly available databases and data aggregators.\n• Analytics and advertising partners.`,
      },
    ],
  },
  {
    title: "2. How We Use Your Information",
    content: `We use the collected information for the following purposes:\n\n• Providing and maintaining our Services.\n• Processing transactions and sending billing notifications.\n• Communicating with you about updates, promotions, and support.\n• Personalizing your experience and recommending relevant features.\n• Analyzing usage patterns to improve our platform.\n• Detecting, preventing, and addressing fraud and security issues.\n• Complying with legal obligations and enforcing our Terms.\n• Conducting research and development for new features.\n\nWe process your data based on: your consent, contractual necessity, legal obligations, and our legitimate business interests.`,
  },
  {
    title: "3. How We Share Your Information",
    content: `We do not sell your personal information. We may share your data with:\n\n• **Service Providers:** Third-party vendors who help us operate our Services (e.g., hosting, payment processing, analytics, customer support). These providers are contractually obligated to protect your data.\n\n• **Business Partners:** With your consent, we may share data with partners for integrated services or joint offerings.\n\n• **Legal Requirements:** We may disclose information if required by law, court order, or government request, or to protect our rights, safety, and property.\n\n• **Business Transfers:** In the event of a merger, acquisition, or sale of assets, your data may be transferred as part of the transaction. We will notify you of any such change.\n\n• **Aggregated/Anonymized Data:** We may share aggregated or de-identified data that cannot reasonably identify you for research, marketing, or analytics purposes.`,
  },
  {
    title: "4. Data Security",
    content: `We implement industry-standard security measures to protect your information:\n\n• **Encryption:** All data in transit is encrypted using TLS 1.3. Data at rest is encrypted using AES-256.\n• **Access Control:** Role-based access control (RBAC) with multi-factor authentication for all internal systems.\n• **Infrastructure:** Our services are hosted on SOC 2 Type II certified cloud infrastructure with 24/7 monitoring.\n• **Audits:** Regular third-party security audits and penetration testing.\n• **Incident Response:** Dedicated security incident response team with defined procedures for breach notification.\n\nWhile we strive to protect your data, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security but are committed to maintaining the highest standards.`,
  },
  {
    title: "5. Data Retention",
    content: `We retain your personal information for as long as necessary to:\n\n• Provide our Services and maintain your account.\n• Comply with legal, accounting, and reporting requirements.\n• Resolve disputes and enforce our agreements.\n\nWhen data is no longer needed, we securely delete or anonymize it. Specific retention periods:\n\n• **Account data:** Retained for the duration of your account plus 30 days after deletion.\n• **Transaction records:** Retained for 7 years for tax and legal compliance.\n• **Usage logs:** Retained for 12 months.\n• **Marketing data:** Retained until you opt out or withdraw consent.`,
  },
  {
    title: "6. Your Rights & Choices",
    content: `Depending on your jurisdiction, you may have the following rights:\n\n• **Access:** Request a copy of the personal data we hold about you.\n• **Correction:** Request correction of inaccurate or incomplete data.\n• **Deletion:** Request deletion of your personal data ("Right to be Forgotten").\n• **Portability:** Request your data in a structured, machine-readable format.\n• **Restriction:** Request restriction of processing in certain circumstances.\n• **Objection:** Object to processing based on legitimate interests or direct marketing.\n• **Withdraw Consent:** Withdraw consent at any time where processing is based on consent.\n\nTo exercise any of these rights, please contact us at privacy@crex24x7.com. We will respond within 30 days.`,
  },
  {
    title: "7. International Data Transfers",
    content: `Crex24x7 operates globally. Your data may be transferred to and processed in countries other than your country of residence, including the United States.\n\nWe ensure appropriate safeguards for international transfers through:\n\n• **Standard Contractual Clauses (SCCs)** approved by the European Commission.\n• **Data Processing Agreements (DPAs)** with all sub-processors.\n• **Adequacy decisions** where applicable.\n• **Certification frameworks** such as the EU-US Data Privacy Framework.\n\nBy using our Services, you consent to the transfer of your data to these jurisdictions.`,
  },
  {
    title: "8. Children's Privacy",
    content: `Our Services are not directed to individuals under the age of 16. We do not knowingly collect personal information from children under 16. If we become aware that we have collected data from a child under 16 without parental consent, we will take steps to delete that information promptly.\n\nIf you are a parent or guardian and believe your child has provided us with personal information, please contact us at privacy@crex24x7.com.`,
  },
  {
    title: "9. California Privacy Rights (CCPA)",
    content: `If you are a California resident, you have additional rights under the California Consumer Privacy Act (CCPA):\n\n• **Right to Know:** Request disclosure of the categories and specific pieces of personal information collected.\n• **Right to Delete:** Request deletion of personal information collected.\n• **Right to Opt-Out:** Opt out of the sale of personal information (we do not sell personal data).\n• **Non-Discrimination:** We will not discriminate against you for exercising your CCPA rights.\n\nTo submit a CCPA request, email us at privacy@crex24x7.com or call +1 (888) 247-CREX. We will verify your identity before processing your request.`,
  },
  {
    title: "10. GDPR Compliance",
    content: `For users in the European Economic Area (EEA), United Kingdom, and Switzerland, we comply with the General Data Protection Regulation (GDPR):\n\n• **Legal Basis:** We process data based on consent, contract performance, legal obligation, or legitimate interest.\n• **Data Protection Officer:** You may contact our DPO at dpo@crex24x7.com.\n• **Supervisory Authority:** You have the right to lodge a complaint with your local data protection authority.\n• **Data Processing Records:** We maintain records of all processing activities as required by Article 30.\n\nCrex24x7 acts as a Data Controller for account and billing data, and as a Data Processor for customer data processed through our Services.`,
  },
  {
    title: "11. Third-Party Links & Services",
    content: `Our Services may contain links to third-party websites, services, or applications. We are not responsible for the privacy practices of these third parties. We encourage you to review the privacy policies of any third-party services you access through our platform.\n\nIntegrations with third-party tools (e.g., Slack, GitHub, AWS) are subject to those providers' terms and privacy policies.`,
  },
  {
    title: "12. Changes to This Policy",
    content: `We may update this Privacy Policy from time to time to reflect changes in our practices, technologies, legal requirements, or other factors. We will notify you of material changes by:\n\n• Posting the updated policy on our website with a revised "Last Updated" date.\n• Sending an email notification to registered users.\n• Displaying a prominent notice within our Services.\n\nYour continued use of the Services after any changes constitutes acceptance of the updated Privacy Policy.`,
  },
  {
    title: "13. Contact Us",
    content: `If you have any questions, concerns, or requests regarding this Privacy Policy, please contact us:\n\nCrex24x7 — Privacy Team\nEmail: privacy@crex24x7.com\nPhone: +1 (888) 247-CREX\nAddress: 100 Technology Drive, Suite 400, San Francisco, CA 94105, USA\n\nData Protection Officer: dpo@crex24x7.com\n\nWe are committed to resolving any privacy concerns promptly and transparently.`,
  },
];

export default function PrivacyPolicy({ open, onClose }: Props) {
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
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Privacy Policy</h2>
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
          <div className="p-5 rounded-2xl bg-accent/5 border border-accent/10">
            <p className="text-sm text-gray-300 leading-relaxed">
              At Crex24x7, we are committed to protecting your privacy and ensuring the security of
              your personal information. This Privacy Policy explains how we collect, use, disclose,
              and safeguard your information when you use our website, products, and services.
              Please read this policy carefully to understand our practices regarding your data.
            </p>
          </div>

          {/* Table of Contents */}
          <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <h3 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">Table of Contents</h3>
            <div className="grid sm:grid-cols-2 gap-1">
              {sections.map((s, i) => (
                <p key={i} className="text-sm text-gray-500 hover:text-primary-light transition-colors cursor-default py-0.5">
                  {s.title}
                </p>
              ))}
            </div>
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
              {section.subsections && (
                <div className="mt-4 space-y-4 pl-4 border-l-2 border-white/[0.06]">
                  {section.subsections.map((sub) => (
                    <div key={sub.subtitle}>
                      <h4 className="text-base font-medium text-gray-200 mb-2">{sub.subtitle}</h4>
                      <div className="text-sm sm:text-base text-gray-400 leading-relaxed whitespace-pre-line">
                        {sub.text}
                      </div>
                    </div>
                  ))}
                </div>
              )}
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
