// components/sections/Testimonials.tsx
import { Star } from "lucide-react";

/**
 * Estrutura de um depoimento exibido na seção "Depoimentos".
 */
interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "testimonial-1",
    name: "Rafael Almeida",
    role: "Cliente frequente",
    comment:
      "Melhor hambúrguer artesanal que já comi. O blend é suculento e o pão brioche faz toda a diferença.",
  },
  {
    id: "testimonial-2",
    name: "Camila Souza",
    role: "Cliente frequente",
    comment:
      "Atendimento excelente e o sabor da brasa é inconfundível. Já virou parada obrigatória nos finais de semana.",
  },
  {
    id: "testimonial-3",
    name: "Bruno Ferreira",
    role: "Cliente frequente",
    comment:
      "Ambiente incrível e cardápio surpreendente. O Black Truffle é simplesmente perfeito.",
  },
];

/**
 * Testimonials Section — Black Burger House
 *
 * Exibe depoimentos de clientes como prova social, logo antes do CTA final.
 * Grid responsivo: 1 coluna (mobile) → 3 colunas (desktop).
 */
export function Testimonials() {
  return (
    <section id="depoimentos" className="relative bg-black py-24 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        {/* Cabeçalho da seção */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-600/30 bg-yellow-600/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-yellow-500">
            Depoimentos
          </span>

          <h2 className="text-3xl font-extrabold uppercase leading-tight tracking-wide text-white sm:text-4xl md:text-5xl">
            Quem prova, <span className="text-orange-500">recomenda</span>
          </h2>

          <p className="mt-5 text-base text-neutral-400 sm:text-lg">
            A opinião de quem já experimentou fala por si só.
          </p>
        </div>

        {/* Grid de depoimentos */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <article
              key={testimonial.id}
              className="flex flex-col rounded-2xl border border-neutral-800 bg-neutral-900 p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-orange-600/40 hover:shadow-[0_0_32px_4px_rgba(234,88,12,0.15)]"
            >
              {/* Estrelas */}
              <div className="flex items-center gap-1" aria-label="Avaliação de 5 estrelas">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={18}
                    className="fill-orange-500 text-orange-500"
                    aria-hidden="true"
                  />
                ))}
              </div>

              {/* Comentário */}
              <p className="mt-4 flex-1 text-sm text-neutral-300 sm:text-base">
                &ldquo;{testimonial.comment}&rdquo;
              </p>

              {/* Identificação do cliente */}
              <div className="mt-6 border-t border-neutral-800 pt-4">
                <span className="block text-sm font-semibold text-white">
                  {testimonial.name}
                </span>
                <span className="block text-xs text-neutral-500">
                  {testimonial.role}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}