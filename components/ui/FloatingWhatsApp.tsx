// components/ui/FloatingWhatsApp.tsx
import { FaWhatsapp } from "react-icons/fa";

export function FloatingWhatsApp() {
  const whatsappUrl = "https://wa.me/5511999999999";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Black Burger House pelo WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg shadow-black/40 transition-all duration-200 ease-out hover:scale-110 hover:bg-green-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
    >
      <span
        className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-40"
        aria-hidden="true"
      />

      <FaWhatsapp
        className="relative h-7 w-7 sm:h-8 sm:w-8"
        aria-hidden="true"
      />
    </a>
  );
}