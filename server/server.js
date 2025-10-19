import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("❌ MONGODB_URI not set in .env");
  process.exit(1);
}

// ---------- Middleware ----------
app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "*",
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use("/api/", limiter);

// ---------- DB ----------
mongoose
  .connect(MONGODB_URI, {
    autoIndex: true,
    dbName: "Grahyam_Astro", // ✅ Force database name
  })
  .then(() => {
    console.log("✅ Connected to MongoDB Atlas");
    console.log("✅ Using Database:", mongoose.connection.name);
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  });

// ---------- Schema ----------
const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 120,
    },
    dateOfBirth: {
      type: String, // YYYY-MM-DD
      required: true,
      validate: {
        validator: (v) => /^\d{4}-\d{2}-\d{2}$/.test(v),
        message: "Invalid date format. Use YYYY-MM-DD",
      },
    },
    timeOfBirth: {
      type: String,
      required: true,
      validate: {
        validator: (v) => /^([01]\d|2[0-3]):([0-5]\d)$/.test(v),
        message: "Invalid time format. Use HH:mm",
      },
    },
    placeOfBirth: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: (v) => /^[A-Za-zÀ-ž\s,.-]{2,120}$/.test(v),
        message: "Invalid place name",
      },
    },
    phoneNumber: {
      type: String,
      required: true,
      validate: {
        validator: (v) => /^\+\d{8,15}$/.test(v), // E.164
        message: "Invalid phone number (must be E.164 like +9198...)",
      },
    },
    countryCode: {
      type: String,
      required: true,
      default: "+91",
      validate: {
        validator: (v) => /^\+\d{1,4}$/.test(v),
        message: "Invalid country code",
      },
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      validate: {
        validator: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
        message: "Invalid email address",
      },
    },
    sendCopy: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

userSchema.index({ createdAt: -1 });

// ✅ Model will use the "users" collection explicitly
const User = mongoose.model("User", userSchema, "users");

// ---------- Routes ----------

// Health Check
app.get("/api/health", (_req, res) => {
  res.json({ ok: true, ts: Date.now(), db: mongoose.connection.name });
});

// Create new user entry
app.post("/api/user", async (req, res) => {
  try {
    const {
      fullName,
      dateOfBirth,
      timeOfBirth,
      placeOfBirth,
      phoneNumber,
      countryCode,
      email,
      sendCopy,
    } = req.body || {};

    if (!phoneNumber) {
      return res.status(400).json({
        success: false,
        message: "phoneNumber is required (E.164 format with +)",
      });
    }

    const user = await User.create({
      fullName,
      dateOfBirth,
      timeOfBirth,
      placeOfBirth,
      phoneNumber,
      countryCode,
      email,
      sendCopy: !!sendCopy,
    });

    // Optional email copy
    if (
      user.sendCopy &&
      process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
    ) {
      sendCopyEmail(user).catch((err) =>
        console.error("Email send error:", err?.message || err)
      );
    }

    res.status(201).json({
      success: true,
      message: "User saved successfully",
      data: user,
    });
  } catch (error) {
    if (error?.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation error",
        errors: error.errors,
      });
    }
    console.error("POST /api/user error:", error);
    res.status(500).json({
      success: false,
      message: "Server error. Please try again later.",
    });
  }
});

// Get all users
app.get("/api/users", async (_req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 }).lean();
    res.json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    console.error("GET /api/users error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ---------- Optional Email (Nodemailer) ----------
async function sendCopyEmail(user) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const from =
    process.env.MAIL_FROM || `"Grahyam Astro" <no-reply@grahyamastro.in>`;

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; line-height:1.6; color:#111">
      <h2>Your Grahyam Astro Request</h2>
      <p>Hi ${user.fullName}, here’s a copy of your submitted details:</p>
      <ul>
        <li><strong>Full Name:</strong> ${user.fullName}</li>
        <li><strong>Date of Birth:</strong> ${user.dateOfBirth}</li>
        <li><strong>Time of Birth:</strong> ${user.timeOfBirth}</li>
        <li><strong>Place of Birth:</strong> ${user.placeOfBirth}</li>
        <li><strong>Phone:</strong> ${user.phoneNumber} (${user.countryCode})</li>
        <li><strong>Email:</strong> ${user.email}</li>
        <li><strong>Submitted:</strong> ${new Date(user.createdAt).toLocaleString()}</li>
      </ul>
      <p>We’ll get back to you shortly. Thank you!</p>
      <hr />
      <p style="font-size:12px;color:#666">© Grahyam Astro</p>
    </div>
  `;

  await transporter.sendMail({
    from,
    to: user.email,
    subject: "Your Grahyam Astro request (copy of details)",
    html,
  });
}

// ---------- Start ----------
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
