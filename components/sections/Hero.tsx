import Image from "next/image";

export function Hero() {
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      <section
        id="home"
        className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-6 pb-16 pt-32 lg:grid-cols-2 lg:px-12"
      >
        <div className="relative z-10">
          <span className="inline-block rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-orange-400">
            Artesanal desde sempre
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-tight md:text-7xl">
            O hambúrguer artesanal que você{" "}
            <span className="text-orange-500">nunca vai esquecer.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-300">
            Blends selecionados, pão brioche e ingredientes preparados para
            entregar uma experiência de sabor inesquecível.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contato"
              className="rounded-lg bg-orange-600 px-8 py-4 text-center font-semibold transition hover:bg-orange-700"
            >
              Peça Agora
            </a>

            <a
              href="#cardapio"
              className="rounded-lg border border-white/30 px-8 py-4 text-center font-semibold transition hover:border-orange-500 hover:bg-white/10"
            >
              Ver Cardápio
            </a>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="absolute h-80 w-80 rounded-full bg-orange-600/20 blur-3xl" />

          <div className="relative h-[380px] w-full max-w-lg md:h-[520px]">
            <Image
  src="/images/burguer.png"
  alt="Hambúrguer artesanal da Black Burger House"
  width={700}
  height={700}
/>
          </div>
        </div>
      </section>
    </main>
  );
}