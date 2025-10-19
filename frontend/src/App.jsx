import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import HeroForm from "./components/HeroForm";
import Footer from "./components/Footer";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import RefundPolicy from "./pages/RefundPolicy";
import ContactUs from "./pages/ContactUs";
import PricingPage from "./pages/Pricing";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      {/* Navbar */}
      <Navbar />

      {/* Routes */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HeroForm />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsAndConditions />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/contactus" element={<ContactUs />} />
          <Route path="/pricing" element={<PricingPage />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Toast container */}
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 5000,
          style: {
            background: "#000",
            color: "#fff",
            border: "1px solid #22c55e", // green border for default
            padding: "12px 16px",
            borderRadius: "10px",
            fontSize: "15px",
            fontWeight: 500,
          },
          success: {
            iconTheme: {
              primary: "#22c55e", // green tick
              secondary: "#000",
            },
          },
          error: {
            style: {
              border: "1px solid #ef4444", // red border for error
            },
            iconTheme: {
              primary: "#ef4444",
              secondary: "#000",
            },
          },
        }}
      />
    </div>
  );
}

export default App;
