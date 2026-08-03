"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Flame, Leaf, Beef } from "lucide-react";

const DIFFERENTIALS = [
  {
    id: "blend",
    title: "Blend artesanal",
    icon: <Beef size={24} />,
  },
  {
    id: "fresh",
    title: "Ingredientes frescos",
    icon: <Leaf size={24} />,
  },
  {
    id: "grill",
    title: "Feito na brasa",
    icon: <Flame size={24} />,
  },
];

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 0.5, 1], [40, 0, -40]);

  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-8, 0, 8]);

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [-3, 0, 3]);

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 1.05]);

  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.2]);

  const glowOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.3, 0.7, 0.3]
  );

  return (
    <section
      id="sobre"
      ref={sectionRef}
      className="bg-black py-24 lg:py-40"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-5 lg:grid-cols-2 lg:px-12">

        {/* Vídeo */}

        <div
          className="flex justify-center"
          style={{ perspective: "1500px" }}
        >
          <div className="relative w-full max-w-md aspect-square">

            <motion.div
              className="absolute inset-0 rounded-full bg-orange-500/20 blur-3xl"
              style={{
                scale: glowScale,
                opacity: glowOpacity,
              }}
            />

            <motion.div
              className="relative z-10 overflow-hidden rounded-3xl shadow-[0_40px_100px_rgba(0,0,0,0.6)]"
              style={{
                y,
                rotateX,
                rotateY,
                scale,
                transformStyle: "preserve-3d",
              }}
            >
              <video
                src="/videos/about-burger.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-contain"
              />
            </motion.div>

          </div>
        </div>

        {/* Texto */}

        <div>

          <span className="rounded-full border border-orange-500/30 bg-orange-500/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-orange-400">
            Nossa essência
          </span>

          <h2 className="mt-6 text-4xl font-extrabold uppercase leading-tight text-white md:text-6xl">
            Mais que um{" "}
            <span className="text-orange-500">
              hambúrguer
            </span>
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-neutral-400">
            Na Black Burger House cada detalhe é pensado para criar uma
            experiência única. Trabalhamos com blends selecionados,
            ingredientes frescos e um preparo artesanal na brasa que faz toda
            diferença.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">

            {DIFFERENTIALS.map((item) => (

              <div
                key={item.id}
                className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6 transition hover:-translate-y-1 hover:border-orange-500/40"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-500/10 text-orange-500">
                  {item.icon}
                </div>

                <h3 className="font-semibold text-white">
                  {item.title}
                </h3>

              </div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );


  const y = useTransform(scrollYProgress, [0, 0.5, 1], [40, 0, -40]);

  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-8, 0, 8]);

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [-3, 0, 3]);

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 1.05]);

  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.2]);

  const glowOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.3, 0.7, 0.3]
  );

  return (
    <section
      id="sobre"
      ref={sectionRef}
      className="bg-black py-24 lg:py-40"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-5 lg:grid-cols-2 lg:px-12">

        {/* Vídeo */}

        <div
          className="flex justify-center"
          style={{ perspective: "1500px" }}
        >
          <div className="relative w-full max-w-md aspect-square">

            <motion.div
              className="absolute inset-0 rounded-full bg-orange-500/20 blur-3xl"
              style={{
                scale: glowScale,
                opacity: glowOpacity,
              }}
            />

            <motion.div
              className="relative z-10 overflow-hidden rounded-3xl shadow-[0_40px_100px_rgba(0,0,0,0.6)]"
              style={{
                y,
                rotateX,
                rotateY,
                scale,
                transformStyle: "preserve-3d",
              }}
            >
              <video
                src="/videos/about-burger.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-contain"
              />
            </motion.div>

          </div>
        </div>

        {/* Texto */}

        <div>

          <span className="rounded-full border border-orange-500/30 bg-orange-500/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-orange-400">
            Nossa essência
          </span>

          <h2 className="mt-6 text-4xl font-extrabold uppercase leading-tight text-white md:text-6xl">
            Mais que um{" "}
            <span className="text-orange-500">
              hambúrguer
            </span>
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-neutral-400">
            Na Black Burger House cada detalhe é pensado para criar uma
            experiência única. Trabalhamos com blends selecionados,
            ingredientes frescos e um preparo artesanal na brasa que faz toda
            diferença.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">

            {DIFFERENTIALS.map((item) => (

              <div
                key={item.id}
                className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6 transition hover:-translate-y-1 hover:border-orange-500/40"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-500/10 text-orange-500">
                  {item.icon}
                </div>

                <h3 className="font-semibold text-white">
                  {item.title}
                </h3>

              </div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Flame, Leaf, Beef } from "lucide-react";

const DIFFERENTIALS = [
  {
    id: "blend",
    title: "Blend artesanal",
    icon: <Beef size={24} />,
  },
  {
    id: "fresh",
    title: "Ingredientes frescos",
    icon: <Leaf size={24} />,
  },
  {
    id: "grill",
    title: "Feito na brasa",
    icon: <Flame size={24} />,
  },
];

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 0.5, 1], [40, 0, -40]);

  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-8, 0, 8]);

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [-3, 0, 3]);

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 1.05]);

  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.2]);

  const glowOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.3, 0.7, 0.3]
  );

  return (
    <section
      id="sobre"
      ref={sectionRef}
      className="bg-black py-24 lg:py-40"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-5 lg:grid-cols-2 lg:px-12">

        {/* Vídeo */}

        <div
          className="flex justify-center"
          style={{ perspective: "1500px" }}
        >
          <div className="relative w-full max-w-md aspect-square">

            <motion.div
              className="absolute inset-0 rounded-full bg-orange-500/20 blur-3xl"
              style={{
                scale: glowScale,
                opacity: glowOpacity,
              }}
            />

            <motion.div
              className="relative z-10 overflow-hidden rounded-3xl shadow-[0_40px_100px_rgba(0,0,0,0.6)]"
              style={{
                y,
                rotateX,
                rotateY,
                scale,
                transformStyle: "preserve-3d",
              }}
            >
              <video
                src="/videos/about-burger.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-contain"
              />
            </motion.div>

          </div>
        </div>

        {/* Texto */}

        <div>

          <span className="rounded-full border border-orange-500/30 bg-orange-500/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-orange-400">
            Nossa essência
          </span>

          <h2 className="mt-6 text-4xl font-extrabold uppercase leading-tight text-white md:text-6xl">
            Mais que um{" "}
            <span className="text-orange-500">
              hambúrguer
            </span>
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-neutral-400">
            Na Black Burger House cada detalhe é pensado para criar uma
            experiência única. Trabalhamos com blends selecionados,
            ingredientes frescos e um preparo artesanal na brasa que faz toda
            diferença.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">

            {DIFFERENTIALS.map((item) => (

              <div
                key={item.id}
                className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6 transition hover:-translate-y-1 hover:border-orange-500/40"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-500/10 text-orange-500">
                  {item.icon}
                </div>

                <h3 className="font-semibold text-white">
                  {item.title}
                </h3>

              </div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}