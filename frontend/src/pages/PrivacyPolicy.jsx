export default function PrivacyPolicy() {
  const effective = "October 2025";

  return (
    <main className="bg-black text-white">
      {/* Top gold separator */}
      <div className="w-full h-[2px] bg-[#F1C338]" />

      {/* Content */}
      <section className="max-w-3xl mx-auto px-6 sm:px-8 py-16 space-y-10">
        {/* Header */}
        <header className="text-center space-y-3">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#F1C338] tracking-wide">
            Privacy Policy
          </h1>
          <p className="text-sm opacity-80 text-white/80">
            Effective Date: {effective}
          </p>
        </header>

        {/* Intro */}
        <p className="leading-relaxed">
          Grahyam Astro (“we”, “our”, “us”) respects your privacy and is committed to protecting your personal
          information. This Policy explains how we collect, use, disclose and protect data when you use our website and services.
        </p>

        {/* Sections */}
        <section>
          <h2 className="text-2xl font-semibold text-[#F1C338] mb-3">1. Information We Collect</h2>
          <ul className="list-disc pl-6 space-y-2 leading-relaxed">
            <li>Personal details: name, date &amp; time of birth, place of birth, email, mobile number.</li>
            <li>Payment info: processed securely by Razorpay; we do not store card/UPI details.</li>
            <li>Automatic data: IP, device/browser info, cookies for analytics and security.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-[#F1C338] mb-3">2. Use of Information</h2>
          <ul className="list-disc pl-6 space-y-2 leading-relaxed">
            <li>Provide readings, consultations and customer support.</li>
            <li>Process payments via Razorpay and send confirmations.</li>
            <li>Improve site experience and communicate important updates.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-[#F1C338] mb-3">3. Data Security</h2>
          <p className="leading-relaxed">
            We use reasonable technical and organizational safeguards (encryption, access controls) to protect your data.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-[#F1C338] mb-3">4. Sharing &amp; Disclosure</h2>
          <p className="leading-relaxed">
            We do not sell your data. Limited sharing occurs with: (a) Razorpay for payment processing, (b) trusted vendors
            (hosting, email, analytics) under confidentiality obligations, and (c) when required by law.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-[#F1C338] mb-3">5. Your Rights</h2>
          <p className="leading-relaxed">
            You can request access, correction, or deletion by emailing{" "}
            <a
              className="underline text-[#F1C338] hover:text-white transition-colors"
              href="mailto:support@grahyamastro.in"
            >
              grahyamastro@gmail.com
            </a>
            . We typically respond within 7 working days.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-[#F1C338] mb-3">6. Cookies</h2>
          <p className="leading-relaxed">
            You can disable non-essential cookies in your browser. Core functionality may require essential cookies.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-[#F1C338] mb-3">7. Updates</h2>
          <p className="leading-relaxed">
            We may update this Policy. The latest version will be posted on this page.
          </p>
        </section>
      </section>

      {/* Bottom separator flush with footer */}
      <div className="w-full h-[2px] bg-[#F1C338]" />
    </main>
  );
}
