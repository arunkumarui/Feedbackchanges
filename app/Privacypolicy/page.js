import React from "react";

export const metadata = {
  title: "Privacy Policy | Digital Hype",
  description:
    "Read the Privacy Policy of Digital Hype to understand how we collect, use, and protect your data.",
  alternates: {
    canonical: "https://www.digitalhypemarketing.com/privacy-policy",
  },
};

/* ── Data ───────────────────────────────────────────────── */
const navSections = [
  { id: "s1",  num: "01", label: "Introduction" },
  { id: "s2",  num: "02", label: "Info We Collect" },
  { id: "s3",  num: "03", label: "How We Use It" },
  { id: "s4",  num: "04", label: "How We Share" },
  { id: "s5",  num: "05", label: "Data Retention" },
  { id: "s6",  num: "06", label: "Cookies" },
  { id: "s7",  num: "07", label: "Third-Party Links" },
  { id: "s8",  num: "08", label: "Data Security" },
  { id: "s9",  num: "09", label: "Your Rights" },
  { id: "s10", num: "10", label: "Contact Us" },
  { id: "s11", num: "11", label: "Policy Changes" },
];

const cookieTypes = [
  {
    dotClass: "essential",
    label: "Essential Cookies",
    desc: "Necessary for the website to function correctly",
  },
  {
    dotClass: "analytics",
    label: "Analytics Cookies",
    desc: "Help us understand visitor behavior (e.g., Google Analytics)",
  },
  {
    dotClass: "marketing",
    label: "Marketing Cookies",
    desc: "Used to deliver relevant advertisements and track campaign performance",
  },
];

const rights = [
  {
    title: "Right to Access",
    desc: "Request a copy of the personal information we hold about you",
  },
  {
    title: "Right to Correction",
    desc: "Request that we correct inaccurate or incomplete data",
  },
  {
    title: "Right to Deletion",
    desc: "Request that we delete your personal information, subject to legal obligations",
  },
  {
    title: "Right to Withdraw Consent",
    desc: "Withdraw your consent to marketing communications at any time",
  },
  {
    title: "Right to Object",
    desc: "Object to the processing of your personal data in certain circumstances",
  },
];

const contactRows = [
  {
    label: "Address",
    value:
      "No. 1, Murugambedu Rd, West Balaji Nagar Extension, Kallikuppam, Ambattur, Chennai, Tamil Nadu – 600053, India",
  },
  { label: "Phone", value: "+91 72007 57271 / +91 94453 24806" },
  {
    label: "Email",
    value: (
      <a href="mailto:infodigitalhype1@gmail.com">infodigitalhype1@gmail.com</a>
    ),
  },
  {
    label: "Website",
    value: (
      <a
        href="https://www.digitalhypemarketing.com"
        target="_blank"
        rel="noreferrer"
      >
        www.digitalhypemarketing.com
      </a>
    ),
  },
];

/* ── Reusable Components ────────────────────────────────── */

const Section = ({ id, num, title, children }) => (
  <div id={id} className="pp-section">
    <div className="pp-section-accent-bar" />
    <div className="pp-section-header">
      <span className="pp-section-num">{num}</span>
      <h2>{title}</h2>
    </div>
    {children}
  </div>
);

const P = ({ children }) => <p className="pp-text mt-3">{children}</p>;

const SubHeading = ({ children }) => (
  <h3 className="pp-sub-heading">{children}</h3>
);

const PolicyList = ({ items }) => (
  <ul className="pp-list">
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
);

/* ── Main Page Component ────────────────────────────────── */
const PrivacyPolicy = () => {
  return (
    <div className="pp-page">

      {/* ── Hero ── */}
      <div className="pp-hero">
        <div className="pp-hero-badge">Legal Document</div>
        <h1>Privacy Policy</h1>
       
        <div className="pp-hero-updated">Last Updated: 2025</div>
      </div>

      {/* ── Body Layout ── */}
      <div className="pp-layout">

        {/* Sidebar */}
        <aside className="pp-sidebar">
          <div className="pp-sidebar-label">Contents</div>
          <nav className="pp-sidebar-nav">
            {navSections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="pp-sidebar-link">
                <span className="pp-nav-num">{s.num}</span>
                {s.label}
              </a>
            ))}
          </nav>
        </aside>

        {/* Main */}
        <main className="pp-main">

          {/* 1 — Introduction */}
          <Section id="s1" num="01" title="Introduction">
            <P>
              Welcome to <strong>Digital Hype</strong> ("we", "us", or "our").
              We are a digital marketing agency based in Chennai, Tamil Nadu,
              India, operating through our website{" "}
              <a
                href="https://www.digitalhypemarketing.com"
                target="_blank"
                rel="noreferrer"
              >
                https://www.digitalhypemarketing.com
              </a>
              . We are committed to protecting your personal information and
              your right to privacy.
            </P>
            <P>
              This Privacy Policy explains how we collect, use, disclose, and
              safeguard your information when you visit our website or engage
              our services. Please read this policy carefully. If you disagree
              with its terms, please discontinue use of our site.
            </P>
          </Section>

          {/* 2 — Information We Collect */}
          <Section id="s2" num="02" title="Information We Collect">
            <P>
              We may collect the following types of information when you
              interact with our website or services:
            </P>
            <SubHeading>2.1 Personal Information You Provide</SubHeading>
            <PolicyList
              items={[
                "Name, email address, phone number, and company name when you fill out our contact forms",
                "Project details, business requirements, and communications submitted through our website",
                "Billing and payment information when you engage our services",
              ]}
            />
            <SubHeading>2.2 Information Automatically Collected</SubHeading>
            <PolicyList
              items={[
                "IP address, browser type, operating system, and device information",
                "Pages visited, time spent on pages, and referring URLs",
                "Cookies and similar tracking technologies (see Section 6)",
              ]}
            />
            <SubHeading>2.3 Third-Party Information</SubHeading>
            <PolicyList
              items={[
                "Information from social media platforms (Facebook, Instagram, LinkedIn) if you interact with our social pages or engage us through those channels",
                "Analytics data from tools such as Google Analytics to understand website usage",
              ]}
            />
          </Section>

          {/* 3 — How We Use */}
          <Section id="s3" num="03" title="How We Use Your Information">
            <P>We use the information we collect for the following purposes:</P>
            <PolicyList
              items={[
                "To respond to your inquiries and provide the digital marketing services you request",
                "To send you project updates, proposals, reports, and billing communications",
                "To improve our website, services, and overall customer experience",
                "To send marketing communications, newsletters, or promotional content (only with your consent)",
                "To comply with applicable Indian laws and regulations",
                "To detect, prevent, and address technical issues or fraudulent activity",
                "To analyze usage trends and measure the effectiveness of our marketing campaigns",
              ]}
            />
          </Section>

          {/* 4 — How We Share */}
          <Section id="s4" num="04" title="How We Share Your Information">
            <P>
              We do not sell, trade, or rent your personal information to third
              parties. We may share your information only in the following
              limited circumstances:
            </P>
            <PolicyList
              items={[
                <>
                  <strong>Service Providers:</strong> Trusted third-party
                  vendors who assist in operating our website, conducting
                  business, or delivering services (e.g., hosting providers,
                  payment processors, analytics platforms), subject to
                  confidentiality obligations
                </>,
                <>
                  <strong>Legal Requirements:</strong> If required to do so by
                  law or in response to valid requests by public authorities
                  (e.g., a court order or government agency)
                </>,
                <>
                  <strong>Business Transfers:</strong> In the event of a
                  merger, acquisition, or sale of company assets, your
                  information may be transferred as part of that transaction
                </>,
                <>
                  <strong>With Your Consent:</strong> We may share information
                  for any other purpose with your explicit consent
                </>,
              ]}
            />
          </Section>

          {/* 5 — Data Retention */}
          <Section id="s5" num="05" title="Data Retention">
            <P>
              We retain your personal information only for as long as necessary
              to fulfill the purposes outlined in this Privacy Policy, or as
              required by applicable law. Client project data is typically
              retained for the duration of the engagement and for a reasonable
              period thereafter for record-keeping purposes.
            </P>
            <P>
              You may request deletion of your data at any time by contacting
              us (see Section 10).
            </P>
          </Section>

          {/* 6 — Cookies */}
          <Section id="s6" num="06" title="Cookies and Tracking Technologies">
            <P>
              Our website uses cookies and similar tracking technologies to
              enhance your browsing experience. Cookies are small data files
              placed on your device that help us remember your preferences,
              understand navigation behavior, and measure marketing performance.
            </P>
            <P>
              You can control or disable cookies through your browser settings
              at any time. However, disabling cookies may affect the
              functionality of certain parts of our website.
            </P>
            <div className="pp-cookie-list">
              {cookieTypes.map((c, i) => (
                <div key={i} className="pp-cookie-item">
                  <div className={`pp-cookie-dot ${c.dotClass}`} />
                  <div>
                    <div className="pp-cookie-label">{c.label}</div>
                    <div className="pp-cookie-desc">{c.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* 7 — Third-Party Links */}
          <Section id="s7" num="07" title="Third-Party Links">
            <P>
              Our website may contain links to third-party websites, including
              our social media pages on Facebook, Instagram, and LinkedIn. We
              are not responsible for the privacy practices of these
              third-party sites.
            </P>
            <P>
              We encourage you to review the privacy policies of any external
              sites you visit.
            </P>
          </Section>

          {/* 8 — Data Security */}
          <Section id="s8" num="08" title="Data Security">
            <P>
              We implement appropriate technical and organizational security
              measures to protect your personal information from unauthorized
              access, disclosure, alteration, or destruction. These measures
              include SSL encryption, secure hosting environments, and
              restricted access to personal data.
            </P>
            <div className="pp-notice">
              ⚠ No method of transmission over the Internet or electronic
              storage is 100% secure. While we strive to use commercially
              acceptable means to protect your information, we cannot guarantee
              its absolute security.
            </div>
          </Section>

          {/* 9 — Your Rights */}
          <Section id="s9" num="09" title="Your Rights">
            <P>
              You have the following rights regarding your personal information,
              in accordance with applicable Indian data protection laws and
              principles:
            </P>
            <div className="pp-rights-grid">
              {rights.map((r, i) => (
                <div key={i} className="pp-right-card">
                  <div className="pp-right-card-title">{r.title}</div>
                  <p>{r.desc}</p>
                </div>
              ))}
            </div>
            <P>
              To exercise any of these rights, please contact us using the
              details in Section 10. We will respond to your request within a
              reasonable timeframe.
            </P>
          </Section>

          {/* 10 — Contact */}
          <Section id="s10" num="10" title="Contact Us">
            <P>
              If you have any questions, concerns, or requests regarding this
              Privacy Policy or our data practices, please contact us:
            </P>
            <div className="pp-contact-card">
              <div className="pp-contact-company">Digital Hype</div>
              {contactRows.map((row, i) => (
                <div key={i} className="pp-contact-row">
                  <span className="pp-contact-label">{row.label}</span>
                  <span>{row.value}</span>
                </div>
              ))}
            </div>
          </Section>

          {/* 11 — Changes */}
          <Section id="s11" num="11" title="Changes to This Privacy Policy">
            <P>
              We reserve the right to update or modify this Privacy Policy at
              any time. Changes will be effective immediately upon posting the
              updated policy on our website with a revised "Last Updated" date.
              We encourage you to review this policy periodically to stay
              informed about how we protect your information.
            </P>
            <P>
              Your continued use of our website after any changes constitutes
              your acceptance of the updated Privacy Policy.
            </P>
          </Section>

        </main>
      </div>
 

    </div>
  );
};

export default PrivacyPolicy;