"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const team = [
  {
    name: "Dr. Aurélie TISNE-DABAN",
    role: "Chirurgien-dentiste",
    image: "/images/expert doctorr.png",
    desc: "Spécialiste en chirurgie dentaire et esthétique du sourire.",
  },
  {
    name: "Dr. Jean-Marc FOURCADE",
    role: "Chirurgien-dentiste",
    image: "/images/expert doctor 2.png",
    desc: "Expert en implantologie et prothèses dentaires.",
  },
  {
    name: "Dr. Sacha DALENSON",
    role: "Chirurgien-dentiste",
    image: "/images/expert doctorr.png",
    desc: "Spécialiste en parodontologie et soins préventifs.",
  },
];

const staff = [
  { name: "Elisabeth", role: "Assistante dentaire" },
  { name: "Lysiane", role: "Assistante dentaire" },
  { name: "Séverine", role: "Accueil & Secrétariat" },
];

export default function Team() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <section ref={sectionRef} className="relative py-24 sm:py-32 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          style={{ opacity }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
            Notre Équipe
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal mb-6">
            Des professionnels <span className="text-gradient">à votre écoute</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Une équipe qualifiée et attentionnée dévouée à vous offrir des soins dentaires de qualité.
          </p>
        </motion.div>

        {/* Doctors */}
        <motion.div style={{ y }} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 shadow-lg">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-lg font-bold">{member.name}</h3>
                  <p className="text-sm text-white/70">{member.role}</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed px-1">{member.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Staff */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="border-t border-gray-200 pt-12"
        >
          <h3 className="text-center text-xl sm:text-2xl font-semibold text-charcoal mb-8">
            Notre Personnel
          </h3>
          <div className="flex flex-wrap justify-center gap-8">
            {staff.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <p className="font-semibold text-charcoal">{member.name}</p>
                <p className="text-sm text-gray-500">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
