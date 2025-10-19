export default function ContactUs() {
  return (
    <main className="bg-black text-white min-h-screen flex flex-col">
      <div className="w-full h-[2px] bg-[#F1C338]" />
      <section className="flex-1 max-w-3xl mx-auto px-6 py-16 space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold text-[#F1C338]">Contact Us</h1>
          <p className="text-white/90">We’d love to hear from you</p>
        </header>

        <p className="text-white/90 leading-relaxed">
          Have questions about your astrology report, consultation, or payment?  
          You can reach out to us directly at:
        </p>

        <div className="space-y-3 text-lg">
          <p>
            📧 Email:{" "}
            <a
              href="mailto:grahyamastro@gmail.com"
              className="text-[#F1C338] underline hover:text-white transition"
            >
              grahyamastro@gmail.com
            </a>
          </p>
        </div>

        <p className="text-white/90 text-sm">
          We will get back to you within 24–48 hours on working days.
        </p>
      </section>
      <div className="w-full h-[2px] bg-[#F1C338]" />
    </main>
  );
}
