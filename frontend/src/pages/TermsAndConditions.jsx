export default function TermsAndConditions() {
  const effective = "October 2025";

  return (
    <main className="bg-black text-white">
      {/* Top gold separator */}
      <div className="w-full h-[2px] bg-[#F1C338]" />

      {/* Main Content */}
      <section className="max-w-3xl mx-auto px-6 sm:px-8 py-16 space-y-10">
        <header className="text-center space-y-3">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#F1C338] tracking-wide">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-white/80">Effective Date: {effective}</p>
        </header>

        {/* 1. Service Nature */}
        <section>
          <h2 className="text-2xl font-semibold text-[#F1C338] mb-3">
            1. Service Nature
          </h2>
          <p className="leading-relaxed">
            Grahyam Astro provides astrology-based insights for guidance and self-awareness.
            Our services are not a substitute for medical, financial, or legal advice.
          </p>
        </section>

        {/* 2. Eligibility */}
        <section>
          <h2 className="text-2xl font-semibold text-[#F1C338] mb-3">2. Eligibility</h2>
          <p className="leading-relaxed">
            Users must be 18 years or older, or access services under parental or guardian supervision.
          </p>
        </section>

        {/* 3. Payments */}
        <section>
          <h2 className="text-2xl font-semibold text-[#F1C338] mb-3">3. Payments</h2>
          <p className="leading-relaxed">
            Payments are processed securely via Razorpay. You agree to provide accurate billing details.
            We do not store card or UPI information on our servers.
          </p>
        </section>

        {/* 4. Refunds & Cancellations */}
        <section>
          <h2 className="text-2xl font-semibold text-[#F1C338] mb-3">
            4. Refunds &amp; Cancellations
          </h2>
          <p className="leading-relaxed">
            Please refer to our{" "}
            <a
              className="underline text-[#F1C338] hover:text-white transition-colors"
              href="/refund-policy"
            >
              Refund Policy
            </a>
            . Once a report or consultation is initiated, refunds are limited as described there.
          </p>
        </section>

        {/* 5. Intellectual Property */}
        <section>
          <h2 className="text-2xl font-semibold text-[#F1C338] mb-3">
            5. Intellectual Property
          </h2>
          <p className="leading-relaxed">
            All content (including text, graphics, and logos) is owned by Grahyam Astro and protected
            under applicable intellectual property laws. Unauthorized use or reproduction is prohibited.
          </p>
        </section>

        {/* 6. Disclaimer */}
        <section>
          <h2 className="text-2xl font-semibold text-[#F1C338] mb-3">6. Disclaimer</h2>
          <p className="leading-relaxed">
            Astrology is interpretative by nature. We do not guarantee outcomes and are not liable for
            decisions made based on our reports or consultations.
          </p>
        </section>

        {/* 7. Governing Law */}
        <section>
          <h2 className="text-2xl font-semibold text-[#F1C338] mb-3">7. Governing Law</h2>
          <p className="leading-relaxed">
            These terms are governed by and construed in accordance with the laws of India.
          </p>
        </section>

        {/* 8. Contact */}
        <section>
          <h2 className="text-2xl font-semibold text-[#F1C338] mb-3">8. Contact</h2>
          <p className="leading-relaxed">
            For queries or support, write to{" "}
            <a
              className="underline text-[#F1C338] hover:text-white transition-colors"
              href="mailto:grahyamastro@gmail.com"
            >
              grahyamastro@gmail.com
            </a>
            .
          </p>
        </section>
      </section>

      {/* Bottom separator flush with footer */}
      <div className="w-full h-[2px] bg-[#F1C338]" />
    </main>
  );
}
