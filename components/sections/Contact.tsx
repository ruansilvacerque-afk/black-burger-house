// components/sections/Contact.tsx
import {
  Clock,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
export function Contact() {
  const whatsappUrl = "https://wa.me/5511999999999";
  const directionsUrl =
    "https://maps.google.com/?q=Av.+Paulista,+1000+-+Bela+Vista,+São+Paulo+-+SP";
  const mapEmbedUrl =
    "https://www.google.com/maps?q=Av.+Paulista,+1000+-+Bela+Vista,+São+Paulo+-+SP&output=embed";

  return (
    <section id="contato" className="relative bg-black py-24 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-600/30 bg-yellow-600/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-yellow-500">
            Contato
          </span>

          <h2 className="text-3xl font-extrabold uppercase leading-tight tracking-wide text-white sm:text-4xl md:text-5xl">
            Venha viver essa{" "}
            <span className="text-orange-500">experiência</span>
          </h2>

          <p className="mt-5 text-base text-neutral-400 sm:text-lg">
            Peça pelo WhatsApp ou venha nos visitar. Estamos te esperando.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center rounded-2xl border border-neutral-800 bg-neutral-900 p-8">
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-600/10 text-orange-500">
                  <MapPin size={20} aria-hidden="true" />
                </span>

                <div>
                  <span className="block text-sm font-semibold text-white">
                    Endereço
                  </span>
                  <span className="block text-sm text-neutral-400">
                    Av. Paulista, 1000 — Bela Vista, São Paulo — SP
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-600/10 text-orange-500">
                  <Phone size={20} aria-hidden="true" />
                </span>

                <div>
                  <span className="block text-sm font-semibold text-white">
                    Telefone / WhatsApp
                  </span>
                  <span className="block text-sm text-neutral-400">
                    (11) 99999-9999
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-600/10 text-orange-500">
                  <Clock size={20} aria-hidden="true" />
                </span>

                <div>
                  <span className="block text-sm font-semibold text-white">
                    Horário de funcionamento
                  </span>
                  <span className="block text-sm text-neutral-400">
                    Terça a domingo, das 18h às 23h30
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
              href={whatsappUrl}
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Pedir pelo WhatsApp (abre em nova aba)"
  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-orange-600 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition-all duration-200 ease-out hover:bg-orange-700 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-500"
>
  <FaWhatsapp className="h-5 w-5 text-green-500" />
  Pedir pelo WhatsApp
</a>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ver como chegar"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition-all duration-200 ease-out hover:border-yellow-500 hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-500"
              >
                <Navigation size={18} aria-hidden="true" />
                Como chegar
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-neutral-800">
            <iframe
              src={mapEmbedUrl}
              title="Localização da Black Burger House no mapa"
              className="min-h-[360px] w-full border-0 grayscale invert-[92%] contrast-[90%] lg:h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}