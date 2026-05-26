import ScrollProgress from "@/components/ScrollProgress";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Values from "@/components/Values";
import Team from "@/components/Team";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Hero />
      <About />
      <Services />
      <Values />
      <Team />
      <Contact />
      <Footer />
      <Chatbot />
    </>
  );
}
