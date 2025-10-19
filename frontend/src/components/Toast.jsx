import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

function Toast({
  message = "Thanks!",
  duration = 3000,
  onClose,
  yOffset = -96, // negative = a little above center (tweak to sit above your form)
}) {
  const [show, setShow] = useState(false);
  const [pop, setPop] = useState(false);

  useEffect(() => {
    if (!message) return;

    setShow(true);
    const t1 = setTimeout(() => setPop(true), 20);
    const t2 = setTimeout(() => {
      setPop(false);
      setShow(false);
      if (onClose) onClose();
    }, duration);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [message, duration, onClose]);

  if (!show) return null;

  const toastNode = (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[9999] pointer-events-none"
      // Wrapper centers the toast; we nudge it with marginTop
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        className={`pointer-events-auto max-w-sm w-[90%] sm:w-auto
          rounded-2xl bg-black/90 text-white border border-white/10
          shadow-[0_15px_60px_rgba(0,0,0,0.6)] backdrop-blur
          p-5 sm:p-6 text-center transition-all duration-200
          ${pop ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
        style={{ marginTop: yOffset }}
      >
        <div className="flex flex-col items-center gap-3">
          {/* Green tick */}
          <span
            className={`inline-flex h-12 w-12 items-center justify-center rounded-full
              bg-emerald-500/15 ring-1 ring-emerald-400/40
              transition-transform duration-200 ${pop ? "scale-100" : "scale-75"}`}
            aria-hidden="true"
          >
            <svg
              className="h-6 w-6 text-emerald-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 12l2 2 4-4" />
              <path d="M21 12A9 9 0 1 1 3 12a9 9 0 0 1 18 0Z" />
            </svg>
          </span>

          {/* Message */}
          <p className="text-base sm:text-lg font-semibold">
            {message}
          </p>
        </div>
      </div>
    </div>
  );

  // Portal to body so no parent layout affects position
  return createPortal(toastNode, document.body);
}

export default Toast;
