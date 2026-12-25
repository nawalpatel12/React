import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import DemoRequestForm from "./DemoRequestForm";

export default function DemoRequestModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-request-title"
        className="relative max-h-[calc(100vh-1.5rem)] w-full max-w-6xl overflow-y-auto rounded-xl bg-white shadow-2xl sm:max-h-[calc(100vh-3rem)]"
      >
        <h2 id="demo-request-title" className="sr-only">
          Book a demo or contact SalesFusion
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close form"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black text-white transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
        >
          <X size={20} />
        </button>
        <DemoRequestForm className="p-6 pt-16 sm:p-8 sm:pt-12 lg:p-11" />
      </section>
    </div>,
    document.body,
  );
}
