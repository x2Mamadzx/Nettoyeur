import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

// Brand Assets
import logoImg from "@assets/IMG_DB5E1E6938D7-1_1783551053605.jpeg";
import storefrontImg from "@assets/IMG_373156D7A3C4-1_1783551036326.jpeg";
import workerImg from "@assets/IMG_0E3A321443D0-1_1783551010530.jpeg";
import customerImg from "@assets/IMG_E36884BFF013-1_1783551070654.jpeg";
import bagImg from "@assets/IMG_3C147871A9A8-1_1783551016439.jpeg";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 50);
      setScrollY(y);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const heroParallaxY = Math.min(scrollY * 0.3, 300);
  const heroOpacityVal = Math.max(1 - scrollY / 500, 0);

  const smoothScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="bg-background min-h-[100dvh] text-foreground font-sans selection:bg-primary selection:text-white">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "bg-background/90 backdrop-blur-md border-b border-border py-4 shadow-sm" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="cursor-pointer" onClick={() => smoothScrollTo('hero')}>
            <img src={logoImg} alt="Nettoyeur du Carrefour Logo" className="h-10 md:h-12 object-contain" />
          </div>
          <div className="hidden md:flex space-x-8 items-center text-sm font-medium tracking-wide">
            <button onClick={() => smoothScrollTo('expertise')} className="hover:text-primary transition-colors">Notre Expertise</button>
            <button onClick={() => smoothScrollTo('services')} className="hover:text-primary transition-colors">Services</button>
            <button onClick={() => smoothScrollTo('boutique')} className="hover:text-primary transition-colors">La Boutique</button>
            <button 
              onClick={() => smoothScrollTo('contact')}
              className="px-6 py-2 bg-secondary text-white rounded-none hover:bg-secondary/90 transition-colors"
            >
              Nous Joindre
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div 
          style={{ transform: `translateY(${heroParallaxY}px)`, opacity: heroOpacityVal }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={storefrontImg} 
            alt="Boutique Nettoyeur du Carrefour" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-background/80"></div>
        </div>

        <div className="container relative z-10 mx-auto px-6 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-6 flex justify-center"
          >
            <span className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">Saint-Georges-de-Beauce</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-secondary leading-tight mb-8"
          >
            La propreté, <br/>notre signature.
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <p className="text-lg md:text-xl text-foreground/80 font-light max-w-2xl mx-auto mb-10">
              Une institution de nettoyage à sec où le soin du vêtement est élevé au rang d'art. Un service discret, précis et d'une qualité absolue.
            </p>
            <button 
              onClick={() => smoothScrollTo('services')}
              className="px-8 py-4 bg-secondary text-white font-medium hover:bg-secondary/90 transition-colors duration-300 shadow-xl"
            >
              Découvrir nos services
            </button>
          </motion.div>
        </div>
      </section>

      {/* Craftsmanship / Expertise */}
      <section id="expertise" className="py-24 md:py-32 bg-white relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
              className="order-2 lg:order-1 relative"
            >
              <div className="absolute -inset-4 border border-primary/20 -z-10 translate-x-4 translate-y-4"></div>
              <img src={workerImg} alt="Nos artisans au travail" className="w-full h-auto object-cover aspect-[4/5]" />
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="order-1 lg:order-2 space-y-8"
            >
              <motion.div variants={fadeUpVariant} className="h-px w-24 bg-primary"></motion.div>
              <motion.h2 variants={fadeUpVariant} className="font-serif text-4xl md:text-5xl text-secondary">
                L'artisanat derrière <br/>chaque fibre.
              </motion.h2>
              <motion.p variants={fadeUpVariant} className="text-foreground/70 text-lg font-light leading-relaxed">
                Ce n'est pas seulement du nettoyage. C'est une restauration minutieuse de ce que vous portez avec fierté. Chaque pièce confiée à notre atelier de Saint-Georges est inspectée, traitée et pressée avec une attention obsessionnelle aux détails.
              </motion.p>
              <motion.p variants={fadeUpVariant} className="text-foreground/70 text-lg font-light leading-relaxed">
                Nos artisans connaissent le langage des tissus, des laines les plus délicates aux cuirs les plus robustes. Nous redonnons vie à votre garde-robe.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section id="services" className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <div className="h-px w-24 bg-primary mx-auto mb-8"></div>
            <h2 className="font-serif text-4xl md:text-5xl text-secondary mb-6">Nos Services</h2>
            <p className="text-foreground/70 text-lg font-light">Une gamme complète de soins textiles conçue pour préserver l'élégance de vos vêtements, année après année.</p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
          >
            {[
              { title: "Nettoyage à sec", desc: "Le soin par excellence pour vos costumes, robes et textiles délicats. Un nettoyage en profondeur qui respecte la structure du vêtement." },
              { title: "Entretien de vêtements de travail", desc: "Un service rigoureux pour les professionnels. Nous assurons une propreté impeccable pour vos tenues de chantier ou de bureau." },
              { title: "Uniformes d'entreprise", desc: "L'image de votre entreprise passe par l'allure de votre équipe. Un entretien régulier et standardisé pour vos uniformes." },
              { title: "Retouches", desc: "Nos couturières ajustent, réparent et perfectionnent vos vêtements pour un tombé parfait sur mesure." },
              { title: "Imperméabilisation", desc: "Protégez vos manteaux et vêtements d'extérieur contre les intempéries avec nos traitements de pointe." },
              { title: "Nettoyage de cuir et daim", desc: "Une expertise rare pour nourrir, nettoyer et raviver l'éclat de vos pièces en cuir et en suède les plus précieuses." }
            ].map((service, idx) => (
              <motion.div key={idx} variants={fadeUpVariant} className="group cursor-default">
                <div className="text-primary font-serif text-2xl mb-4">{(idx + 1).toString().padStart(2, '0')}</div>
                <h3 className="text-xl font-medium text-secondary mb-3">{service.title}</h3>
                <p className="text-foreground/70 font-light leading-relaxed">{service.desc}</p>
                <div className="mt-6 h-px w-0 bg-primary group-hover:w-full transition-all duration-500"></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* The Boutique / Customer Experience */}
      <section id="boutique" className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.div variants={fadeUpVariant} className="h-px w-24 bg-primary"></motion.div>
              <motion.h2 variants={fadeUpVariant} className="font-serif text-4xl md:text-5xl text-secondary">
                L'expérience <br/>en boutique.
              </motion.h2>
              <motion.p variants={fadeUpVariant} className="text-foreground/70 text-lg font-light leading-relaxed">
                Poussez les portes de notre boutique au Carrefour Saint-Georges. Vous y trouverez un accueil chaleureux, un conseil expert et le parfum rassurant du linge propre.
              </motion.p>
              <motion.p variants={fadeUpVariant} className="text-foreground/70 text-lg font-light leading-relaxed">
                Chaque commande vous est remise soigneusement emballée, prête à être portée ou rangée. Une expérience fluide du dépôt jusqu'à la collecte.
              </motion.p>
            </motion.div>
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
              className="relative"
            >
              <img src={customerImg} alt="Un client au comptoir" className="w-full h-auto object-cover aspect-square" />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
              className="order-2 lg:order-1"
            >
              <img src={bagImg} alt="Nos sacs de nettoyage" className="w-full h-auto object-cover aspect-[4/3] bg-background/50" />
            </motion.div>
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="order-1 lg:order-2 space-y-8 lg:pl-12"
            >
              <motion.h2 variants={fadeUpVariant} className="font-serif text-3xl md:text-4xl text-secondary">
                Le souci du détail, <br/>jusqu'à l'emballage.
              </motion.h2>
              <motion.p variants={fadeUpVariant} className="text-foreground/70 text-lg font-light leading-relaxed">
                L'excellence de notre service se prolonge dans la présentation. Vos vêtements vous reviennent dans des housses élégantes, préservant leur pressage parfait jusqu'à votre domicile.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact & Hours */}
      <section id="contact" className="py-24 md:py-32 bg-secondary text-white relative">
        <div className="absolute inset-0 opacity-5">
          <img src={storefrontImg} alt="Background" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeUpVariant} className="font-serif text-4xl md:text-5xl mb-12">Rendez-nous visite</motion.h2>
              <motion.div variants={fadeUpVariant} className="space-y-6 text-white/80 font-light text-lg">
                <div>
                  <h4 className="text-primary font-medium tracking-wide uppercase text-sm mb-2">Adresse</h4>
                  <p>Carrefour Saint-Georges<br/>Saint-Georges-de-Beauce, QC</p>
                </div>
                <div>
                  <h4 className="text-primary font-medium tracking-wide uppercase text-sm mb-2">Téléphone</h4>
                  <p className="text-xl">(418) 227-7443</p>
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeUpVariant} className="font-serif text-4xl md:text-5xl mb-12">Heures d'ouverture</motion.h2>
              <motion.div variants={fadeUpVariant} className="space-y-4 text-white/80 font-light text-lg">
                <div className="flex justify-between border-b border-white/10 pb-4">
                  <span>Lundi au Vendredi</span>
                  <span>8h30 – 17h30</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-4">
                  <span>Samedi</span>
                  <span>9h00 – 14h00</span>
                </div>
                <div className="flex justify-between pb-4">
                  <span>Dimanche</span>
                  <span className="text-primary">Fermé</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background py-12 border-t border-border">
        <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <img src={logoImg} alt="Nettoyeur du Carrefour" className="h-8 object-contain opacity-80" />
          </div>
          <div className="text-sm text-foreground/50 font-light text-center md:text-right">
            &copy; {new Date().getFullYear()} Nettoyeur du Carrefour. Tous droits réservés.<br/>
            La propreté, notre signature.
          </div>
        </div>
      </footer>
    </div>
  );
}
