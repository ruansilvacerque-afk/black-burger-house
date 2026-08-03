import Image from "next/image";
import { Reveal } from "@/components/RevealAnimation";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
}

const menuItems: MenuItem[] = [
  {
    id: "classic-smash",
    name: "Classic Smash",
    description:
      "Blend 180g, queijo cheddar, cebola caramelizada e molho da casa.",
    price: "R$ 32,90",
    image: "/images/burger-1.png",
  },
  {
    id: "bacon-brisket",
    name: "Bacon Brisket",
    description:
      "Blend 200g, bacon crocante, cheddar e barbecue defumado.",
    price: "R$ 38,90",
    image: "/images/burger-2.png",
  },
  {
    id: "black-truffle",
    name: "Black Truffle",
    description:
      "Blend 200g, cogumelos, queijo gruyère e maionese trufada.",
    price: "R$ 44,90",
    image: "/images/burger-3.png",
  },
];

export function Menu() {
  return (
    <section id="cardapio" className="bg-zinc-950 px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-block rounded-full border border-orange-500/40 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-orange-400">
            Nosso Cardápio
          </span>

          <h2 className="mt-6 text-4xl font-bold md:text-6xl">
            Feito na brasa, do jeito que{" "}
            <span className="text-orange-500">deveria ser.</span>
          </h2>

          <p className="mt-5 text-lg text-gray-400">
            Conheça alguns dos hambúrgueres mais pedidos da casa.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item, index) => (
            <Reveal
              key={item.id}
              delay={index * 0.2}
              direction="up"
              className="h-full"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 transition-all duration-300 hover:-translate-y-2 hover:border-orange-500/50 hover:shadow-[0_20px_50px_rgba(249,115,22,0.15)]">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={item.image}
                    alt={`Hambúrguer ${item.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl font-bold">{item.name}</h3>

                  <p className="mt-3 min-h-12 flex-1 text-sm leading-relaxed text-gray-400">
                    {item.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-4">
                    <span className="text-2xl font-bold text-orange-500">
                      {item.price}
                    </span>

                    <a
                      href="#contato"
                      className="rounded-lg bg-orange-600 px-4 py-3 text-sm font-semibold transition hover:bg-orange-700"
                    >
                      Pedir Agora
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}