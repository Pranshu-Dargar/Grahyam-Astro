import { Link } from "react-router-dom";

function PricingPage() {
  return (
    <section className="min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-black via-[#0a0a0a] to-black text-white flex items-center justify-center px-4 py-12">
      <div className="mx-auto w-full max-w-md sm:max-w-lg">
        {/* Title */}
        <h1 className="text-center text-4xl sm:text-5xl font-extrabold text-[#F1C338] mb-8">
          Pricing
        </h1>

        {/* Card */}
        <div className="bg-[#111] border border-[#F1C338]/30 rounded-2xl shadow-lg p-6 sm:p-8 w-full text-center">
          <h2 className="text-xl sm:text-2xl font-semibold text-[#F1C338] mb-4 break-words">
            1-on-1 Call with Astrologer
          </h2>

          {/* Price */}
          <p className="mb-6 sm:mb-8 leading-none">
            <span className="align-top text-2xl sm:text-3xl font-bold text-[#F1C338]">₹</span>
            <span className="text-4xl sm:text-5xl font-extrabold text-[#F1C338]">5000</span>
          </p>

          {/* Button — compact rectangular shape */}
          <Link
            to="/"
            className="
              inline-flex items-center justify-center
              px-6 py-3
              rounded-lg
              bg-[#F1C338] text-black font-semibold
              shadow-md
              transition-transform duration-200
              hover:bg-[#d9a728] hover:scale-105
              focus:outline-none focus:ring-2 focus:ring-[#F1C338]/60
            "
          >
            Book Your Call
          </Link>
        </div>

        {/* Note */}
        <p className="mt-8 text-gray-400 text-sm text-center px-2">
          *Once payment is completed, we will contact you via WhatsApp or Email.
        </p>
      </div>
    </section>
  );
}

export default PricingPage;
