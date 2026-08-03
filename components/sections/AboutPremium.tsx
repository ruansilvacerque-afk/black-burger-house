"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Beef, Flame, Leaf } from "lucide-react";

interface Differential {
  id: string;
  title: string;
  icon: ReactNode;
}

const DIFFERENTIALS: Differential[] = [
  {
    id: "blend",
    title: "Blend artesanal",
    icon: <Beef size={24} aria-hidden="true" />,
  },
  {
    id: "fresh",
    title: "Ingredientes frescos",
    icon: <Leaf size={24} aria-hidden="true" />,
  },
  {
    id: "grill",
    title: "Feito na brasa",
    icon: <Flame size={24} aria-hidden="true" />,
  },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const translateY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldReduceMotion ? [0, 0, 0] : [60, 0, -60],
  );

  const rotateY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldReduceMotion ? [0, 0, 0] : [-10, 0, 10],
  );

  const rotateX = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldReduceMotion ? [0, 0, 0] : [-4, 0, 4],
  );

  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldReduceMotion ? [1, 1, 1] : [0.94, 1.02, 1.07],
  );

  const glowScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldReduceMotion ? [1, 1, 1] : [0.85, 1, 1.15],
  );

  const glowOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldReduceMotion ? [0.4, 0.4, 0.4] : [0.35, 0.65, 0.35],
  );

  const fadeUpTransition = (delay: number) => ({
    duration: shouldReduceMotion ? 0 : 0.6,
    delay: shouldReduceMotion ? 0 : delay,
    ease: "easeOut" as const,
  });

  return (
    <section
      id="sobre"
      ref={sectionRef}
      className="relative overflow-hidden bg-black py-24 lg:py-40"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-12">
        <div
          className="relative order-1 flex items-center justify-center lg:order-none lg:justify-start"
          style={{ perspective: "1600px" }}
        >
          <div className="relative aspect-square w-full max-w-xl bg-black">
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-orange-500/30 blur-[120px]"
              style={{
                scale: glowScale,
                opacity: glowOpacity,
              }}
            />

            <motion.div
              className="relative z-10 h-full w-full overflow-hidden rounded-3xl bg-black shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
              style={{
                y: translateY,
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
                preload="metadata"
                aria-label="Hambúrguer artesanal da Black Burger House sendo montado em camadas"
                className="h-full w-full bg-black object-contain"
              />
            </motion.div>
          </div>
        </div>

        <div className="order-2 flex flex-col items-start text-left lg:order-none">
          <motion.span
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={fadeUpTransition(0)}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-600/30 bg-yellow-600/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-yellow-500"
          >
            Nossa Essência
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={fadeUpTransition(0.15)}
            className="text-3xl font-extrabold uppercase leading-tight tracking-wide text-white sm:text-4xl md:text-5xl"
          >
            Mais que um <span className="text-orange-500">hambúrguer</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={fadeUpTransition(0.3)}
            className="mt-6 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg"
          >
            Na Black Burger House, cada detalhe é pensado para criar uma
            experiência única. Trabalhamos com blends selecionados, pão
            brioche feito na casa, ingredientes frescos escolhidos a dedo e
            um preparo artesanal na brasa que traz o sabor que só o fogo é
            capaz de dar.
          </motion.p>

          <div className="mt-10 grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
            {DIFFERENTIALS.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 16,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={fadeUpTransition(0.45 + index * 0.15)}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: -6,
                        scale: 1.03,
                      }
                }
                className="flex flex-col items-start gap-3 rounded-2xl border border-neutral-800 bg-neutral-900 p-5 transition-colors duration-300 hover:border-orange-600/50 hover:shadow-[0_0_28px_4px_rgba(234,88,12,0.2)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-600/10 text-orange-500">
                  {item.icon}
                </span>

                <span className="text-sm font-semibold text-white">
                  {item.title}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}