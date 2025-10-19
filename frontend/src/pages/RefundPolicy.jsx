export default function RefundPolicy() {
  const effective = "October 2025";

  return (
    <main className="bg-black text-white">
      {/* Top gold separator */}
      <div className="w-full h-[2px] bg-[#F1C338]" />

      {/* Content */}
      <section className="max-w-3xl mx-auto px-6 sm:px-8 py-16 space-y-10">
        <header className="text-center space-y-3">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#F1C338] tracking-wide">
            Refund Policy
          </h1>
          <p className="text-sm text-white/80">Effective Date: {effective}</p>
        </header>

        {/* 1. Eligibility */}
        <section>
          <h2 className="text-2xl font-semibold text-[#F1C338] mb-3">
            1. Eligibility
          </h2>
          <ul className="list-disc pl-6 space-y-2 leading-relaxed">
            <li>Non-delivery of service within the promised timeline.</li>
            <li>Duplicate payment for the same order.</li>
            <li>Technical error during payment via Razorpay.</li>
          </ul>
          <p className="mt-3 leading-relaxed">
            Requests must be made within 7 days of purchase.
          </p>
        </section>

        {/* 2. Non-Refundable */}
        <section>
          <h2 className="text-2xl font-semibold text-[#F1C338] mb-3">
            2. Non-Refundable
          </h2>
          <ul className="list-disc pl-6 space-y-2 leading-relaxed">
            <li>Reports or readings already delivered.</li>
            <li>Dissatisfaction with interpretation or predictions.</li>
            <li>Incorrect details provided by the customer (e.g., wrong birth time).</li>
          </ul>
        </section>

        {/* 3. Process */}
        <section>
          <h2 className="text-2xl font-semibold text-[#F1C338] mb-3">3. Process</h2>
          <p className="leading-relaxed">
            Email your order ID and reason to{" "}
            <a
              className="underline text-[#F1C338] hover:text-white transition-colors"
              href="mailto:grahyamastro@gmail.com"
            >
              grahyamastro@gmail.com
            </a>
            . Approved refunds are processed to the original payment method via Razorpay within 7–10 business days.
          </p>
        </section>

        {/* 4. Cancellations */}
        <section>
          <h2 className="text-2xl font-semibold text-[#F1C338] mb-3">4. Cancellations</h2>
          <p className="leading-relaxed">
            If you cancel before we begin processing your report, a full refund is possible. Once work starts,
            refunds depend on the stage of completion.
          </p>
        </section>

        {/* 5. Contact */}
        <section>
          <h2 className="text-2xl font-semibold text-[#F1C338] mb-3">5. Contact</h2>
          <p className="leading-relaxed">
            For any questions or refund-related concerns, reach us at{" "}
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
