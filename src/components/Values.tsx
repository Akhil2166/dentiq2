"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const values = [
  {
    title: "Bienveillance",
    icon: "❤️",
    desc: "Chez notre cabinet dentaire, la bienveillance est au cœur de notre pratique. Nous comprenons que chaque patient est unique, et nous mettons tout en œuvre pour créer un environnement chaleureux et rassurant.",
  },
  {
    title: "Excellence",
    icon: "🏆",
    desc: "Notre équipe qualifiée et attentionnée est dévouée à vous offrir des soins dentaires de qualité, tout en veillant à votre confort à chaque étape de votre parcours avec nous.",
  },
  {
    title: "Confiance",
    icon: "🤝",
    desc: "Nous croyons que la bienveillance est la clé pour établir une relation de confiance avec nos patients, et nous sommes honorés de vous accueillir dans notre cabinet dentaire.",
  },
];

export default function Values() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={sectionRef} className="relative py-24 sm:py-32 bg-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/[0.03] via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div style={{ y }} className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
            Pourquoi le 6B ?
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal mb-6">
            Nos <span className="text-gradient">Valeurs</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-8">
          {values.map((value, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group p-8 rounded-2xl bg-cream hover:bg-white border border-transparent hover:border-primary/10 transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-500">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold text-charcoal mb-3">{value.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
