"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const services = [
  {
    title: "Omnipratique",
    subtitle: "Approche complète",
    desc: "Une approche complète et polyvalente des soins dentaires, assurant la prise en charge de chaque patient dans sa globalité. Des soins préventifs, esthétiques, et curatifs.",
    image: "/images/treatment.png",
    features: ["Soins préventifs", "Traitements curatifs", "Suivi personnalisé"],
  },
  {
    title: "Implantologie",
    subtitle: "Solutions durables",
    desc: "Restaurer des dents manquantes de façon durable et naturelle grâce à des implants en titane. Stabilité, esthétique et confort optimal.",
    image: "/images/modern tools.png",
    features: ["Implants en titane", "Prothèses sur mesure", "Résultat naturel"],
  },
  {
    title: "Parodontologie",
    subtitle: "Santé des gencives",
    desc: "Prévenir, diagnostiquer et traiter les maladies parodontales. Des techniques spécifiques pour la santé de vos gencives et tissus de soutien.",
    image: "/images/cleaning.png",
    features: ["Traitement des gencives", "Détartrage profond", "Prévention"],
  },
  {
    title: "Esthétique du Sourire",
    subtitle: "Votre sourire idéal",
    desc: "Harmoniser l'apparence de votre sourire : couleur, forme et alignement des dents. Blanchiment, facettes, couronnes en céramique.",
    image: "/images/before after image.png",
    features: ["Blanchiment", "Facettes", "Couronnes céramique"],
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const isReversed = index % 2 === 1;
  const cardRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 85%", "end 15%"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [isReversed ? 80 : -80, 0]);
  const imgX = useTransform(scrollYProgress, [0, 1], [isReversed ? -80 : 80, 0]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  return (
    <div
      ref={cardRef}
      className="grid lg:grid-cols-2 gap-12 items-center"
      style={{ direction: isReversed ? "rtl" : "ltr" }}
    >
      <motion.div
        style={{ x, opacity: cardOpacity }}
        className="space-y-6"
        dir="ltr"
      >
        <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
          {service.subtitle}
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold text-charcoal">
          {service.title}
        </h3>
        <p className="text-gray-600 leading-relaxed">
          {service.desc}
        </p>
        <ul className="space-y-3">
          {service.features.map((feature, fi) => (
            <li key={fi} className="flex items-center gap-3 text-gray-700">
              <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
        >
          En savoir plus
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
          </svg>
        </a>
      </motion.div>

      <motion.div
        style={{ x: imgX, opacity: cardOpacity }}
        className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl"
        dir="ltr"
      >
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 to-transparent" />
      </motion.div>
    </div>
  );
}

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.1], [60, 0]);

  return (
    <section id="services" ref={sectionRef} className="relative py-24 sm:py-32 bg-white overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-bl from-primary/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-accent/5 to-transparent rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          style={{ opacity: titleOpacity, y: titleY }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
            Nos Services
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal mb-6">
            Des soins dentaires <span className="text-gradient">d'exception</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Une expertise multidisciplinaire pour répondre à tous vos besoins en santé bucco-dentaire.
          </p>
        </motion.div>

        <div className="space-y-24">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
