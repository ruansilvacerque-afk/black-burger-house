// components/layout/Footer.tsx
import { FaInstagram, } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = "https://wa.me/5511999999999";
  const instagramUrl = "https://instagram.com";

  return (
    <footer className="border-t border-neutral-800 bg-neutral-950">
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-4">
            <span className="text-xl font-extrabold uppercase tracking-wide text-white">
              Black Burger House
            </span>

            <p className="max-w-xs text-sm leading-relaxed text-neutral-400">
              Hambúrgueres artesanais feitos na brasa, com blends selecionados
              e ingredientes frescos. Mais que um lanche, uma experiência.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-sm font-semibold uppercase tracking-wide text-white">
              Navegação
            </span>

            <nav
              className="flex flex-col gap-3"
              aria-label="Navegação do rodapé"
            >
              <a
                href="#home"
                className="w-fit text-sm text-neutral-400 transition-colors hover:text-orange-500"
              >
                Home
              </a>

              <a
                href="#cardapio"
                className="w-fit text-sm text-neutral-400 transition-colors hover:text-orange-500"
              >
                Cardápio
              </a>

              <a
                href="#sobre"
                className="w-fit text-sm text-neutral-400 transition-colors hover:text-orange-500"
              >
                Sobre
              </a>

              <a
                href="#contato"
                className="w-fit text-sm text-neutral-400 transition-colors hover:text-orange-500"
              >
                Contato
              </a>
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-sm font-semibold uppercase tracking-wide text-white">
              Redes sociais
            </span>

            <div className="flex items-center gap-4">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Black Burger House"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-800 text-neutral-400 transition-all duration-200 hover:-translate-y-1 hover:border-orange-600/40 hover:text-orange-500"
              >
                <FaInstagram className="h-5 w-5" aria-hidden="true" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da Black Burger House"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-800 text-neutral-400 transition-all duration-200 hover:-translate-y-1 hover:border-green-500/40 hover:text-green-500"
              >
                <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-neutral-800 pt-6">
          <p className="text-center text-xs text-neutral-500">
            © {currentYear} Black Burger House. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}