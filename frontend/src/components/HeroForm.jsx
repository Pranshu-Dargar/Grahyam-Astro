import { useState, useMemo } from "react";
import toast from "react-hot-toast";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

function HeroForm({ showToast }) {
  const [formData, setFormData] = useState({
    fullName: "",
    dateOfBirth: "",     // NEW
    timeOfBirth: "",
    placeOfBirth: "",
    phoneNumber: "",     // digits only (react-phone-input-2 gives without '+')
    countryCode: "+91",
    email: "",           // NEW
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // compute YYYY-MM-DD for max (today) once
  const today = useMemo(() => new Date().toISOString().split("T")[0], []);
  const minDob = "1900-01-01";

  // --- Helpers ---
  const validateForm = () => {
    const e = {};

    if (!formData.fullName.trim()) e.fullName = "Full name is required";

    // DOB
    if (!formData.dateOfBirth) {
      e.dateOfBirth = "Date of birth is required";
    } else if (formData.dateOfBirth > today || formData.dateOfBirth < minDob) {
      e.dateOfBirth = "Please select a valid date";
    }

    // Time (24h HH:mm)
    const timeRe = /^([01]\d|2[0-3]):([0-5]\d)$/;
    if (!formData.timeOfBirth.trim()) e.timeOfBirth = "Time of birth is required";
    else if (!timeRe.test(formData.timeOfBirth)) e.timeOfBirth = "Invalid time format. Use HH:mm";

    // Place
    if (!formData.placeOfBirth.trim()) e.placeOfBirth = "Place of birth is required";

    // Phone (India default)
    const digits = (formData.phoneNumber || "").replace(/\D/g, "");
    const cc = (formData.countryCode || "+91").replace(/\D/g, ""); // "91"
    const national = digits.startsWith(cc) ? digits.slice(cc.length) : digits;

    if (!digits) {
      e.phoneNumber = "Mobile number is required";
    } else if (cc === "91" && !/^[6-9]\d{9}$/.test(national)) {
      e.phoneNumber = "Invalid Indian mobile number (10 digits, starts 6–9)";
    }

    // Email
    if (!formData.email.trim()) {
      e.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email)) {
      e.email = "Please enter a valid email address";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const payload = {
        fullName: formData.fullName,
        dateOfBirth: formData.dateOfBirth,
        timeOfBirth: formData.timeOfBirth,
        placeOfBirth: formData.placeOfBirth,
        email: formData.email,
        phoneNumber: `+${formData.phoneNumber.replace(/\D/g, "")}`, // E.164 with '+'
        countryCode: formData.countryCode,
      };

      const res = await fetch("http://localhost:5000/api/user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success("Thank you for booking your 1-on-1 astrology session with Grahyam Astro! 🌙 Our astrologer will contact you soon on WhatsApp with your session details.");
        setFormData({
          fullName: "",
          dateOfBirth: "",
          timeOfBirth: "",
          placeOfBirth: "",
          phoneNumber: "",
          countryCode: "+91",
          email: "",
        });
      } else {
        toast.error(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      toast.error("Failed to submit. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="home" className="bg-gold text-black">
      <div className="min-h-[85vh] flex items-center justify-center px-4">
        <div className="w-full max-w-[560px]">
          {/* Heading */}
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-3">
              ᴛʀᴜᴛʜ ꜰʀᴏᴍ ᴛʜᴇ ꜱᴛᴀʀꜱ, ɴᴏᴛ ꜰᴀɪʀʏᴛᴀʟᴇꜱ.
            </h1>
          </div>

          {/* Card */}
          <form onSubmit={handleSubmit} className="t-card t-card--dark">
            {/* Full Name */}
            <div className="t-group">
              <label htmlFor="fullName" className="t-label t-label--gold">Full Name</label>
              <div className="t-field t-field--dark">
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="t-control t-control--gold"
                  placeholder="Enter your full name"
                  required
                />
              </div>
              {errors.fullName && <p className="t-error">{errors.fullName}</p>}
            </div>

            {/* Date of Birth (NEW) */}
            <div className="t-group">
              <label htmlFor="dateOfBirth" className="t-label t-label--gold">Date of Birth</label>
              <div className="t-field t-field--dark">
                <input
                  id="dateOfBirth"
                  name="dateOfBirth"
                  type="date"
                  className="t-control t-control--gold t-control--date"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  min={minDob}
                  max={today}
                  required
                />
              </div>
              {errors.dateOfBirth && <p className="t-error">{errors.dateOfBirth}</p>}
            </div>

            {/* Time of Birth */}
            <div className="t-group">
              <label htmlFor="timeOfBirth" className="t-label t-label--gold">
                Time of Birth (24-hour format)
              </label>
              <div className="t-field t-field--dark">
                <input
                  id="timeOfBirth"
                  name="timeOfBirth"
                  type="text"
                  inputMode="numeric"
                  pattern="([01][0-9]|2[0-3]):[0-5][0-9]"
                  value={formData.timeOfBirth}
                  onChange={handleChange}
                  className="t-control t-control--gold"
                  placeholder="HH:mm (e.g., 14:30)"
                  aria-describedby="timeHelp"
                  required
                />
              </div>
              <p id="timeHelp" className="t-help t-help--gold">
                Use 24-hour format, e.g., 09:05 or 18:45
              </p>
              {errors.timeOfBirth && <p className="t-error">{errors.timeOfBirth}</p>}
            </div>

            {/* Place of Birth */}
            <div className="t-group">
              <label htmlFor="placeOfBirth" className="t-label t-label--gold">Place of Birth</label>
              <div className="t-field t-field--dark">
                <input
                  id="placeOfBirth"
                  name="placeOfBirth"
                  type="text"
                  autoComplete="address-level2"
                  value={formData.placeOfBirth}
                  onChange={handleChange}
                  className="t-control t-control--gold"
                  placeholder="City, State (e.g., Ludhiana, Punjab)"
                  pattern="^[A-Za-zÀ-ž\s,]+$"
                  title="Please enter a valid place name"
                  required
                />
              </div>
              {errors.placeOfBirth && <p className="t-error">{errors.placeOfBirth}</p>}
            </div>

            {/* Phone Number */}
            <div className="t-group">
              <label htmlFor="phone" className="t-label t-label--gold">Phone Number</label>
              <div className="phone-wrapper">
                <PhoneInput
                  country={"in"}
                  value={formData.phoneNumber}
                  onChange={(phone, countryData) => {
                    setFormData((p) => ({
                      ...p,
                      phoneNumber: phone,
                      countryCode: `+${countryData.dialCode}`,
                    }));
                    if (errors.phoneNumber) setErrors((prev) => ({ ...prev, phoneNumber: "" }));
                  }}
                  inputProps={{
                    name: "phoneNumber",
                    required: true,
                    autoFocus: false,
                  }}
                  containerClass="phone-container"
                  inputClass="phone-input"
                  buttonClass="phone-button"
                  dropdownClass="phone-dropdown"
                  countryCodeEditable={false}
                  enableSearch
                />
              </div>
              {errors.phoneNumber && <p className="t-error">{errors.phoneNumber}</p>}
            </div>

            {/* Email (NEW, after phone) */}
            <div className="t-group">
              <label htmlFor="email" className="t-label t-label--gold">Email</label>
              <div className="t-field t-field--dark">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="t-control t-control--gold"
                  placeholder="example123@gmail.com"
                  required
                />
              </div>
              {errors.email && <p className="t-error">{errors.email}</p>}
            </div>

            <button type="submit" disabled={isSubmitting} className="t-btn t-btn--gold">
              {isSubmitting ? "Submitting…" : "Save & Pay"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default HeroForm;
