/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { ChevronRight, Mail, Shield, Globe, Zap, ArrowRight, X, Menu as MenuIcon, Instagram, Twitter, Youtube } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const SECTION_TRANSITION = { duration: 1.2, ease: [0.22, 1, 0.36, 1] };

const MenuDrawer = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const menuItems = [
    { name: "The System", href: "#system" },
    { name: "The 7 Pillars", href: "#pillars" },
    { name: "Our Story", href: "#story" },
    { name: "Shop All", href: "#shop" },
    { name: "Membership", href: "#membership" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/80 backdrop-blur-md z-[60]"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-ink border-l border-gold/10 z-[70] p-12 flex flex-col"
          >
            <div className="flex justify-between items-center mb-16">
              <div className="text-[10px] tracking-[0.4em] font-bold uppercase text-gold/80">GODS & KINGS</div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-gold/10 rounded-full transition-colors group"
              >
                <X className="w-6 h-6 text-gold group-hover:rotate-90 transition-transform duration-300" />
              </button>
            </div>

            <nav className="flex flex-col gap-8 flex-grow">
              {menuItems.map((item, idx) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.05 }}
                  onClick={onClose}
                  className="text-4xl md:text-5xl font-serif text-gold/40 hover:text-gold transition-colors relative group w-fit"
                >
                  <span className="relative z-10">{item.name}</span>
                  <motion.span 
                    className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all group-hover:w-full"
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </nav>

            <div className="mt-auto pt-12 border-t border-gold/10">
              <div className="flex gap-6 mb-8">
                <Instagram className="w-5 h-5 text-gold/60 hover:text-gold cursor-pointer transition-colors" />
                <Twitter className="w-5 h-5 text-gold/60 hover:text-gold cursor-pointer transition-colors" />
                <Youtube className="w-5 h-5 text-gold/60 hover:text-gold cursor-pointer transition-colors" />
              </div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-gold/40">
                © 2026 GODS & KINGS. ALL RIGHTS RESERVED.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, ...SECTION_TRANSITION }}
        className={`fixed top-0 left-0 w-full z-50 px-8 py-5 flex justify-between items-center transition-all duration-500 ${
          isScrolled ? "bg-ink/95 backdrop-blur-xl border-b border-gold/10 py-3" : "bg-transparent py-6"
        }`}
      >
        <div className="flex items-center">
          <div className={`font-serif tracking-[0.3em] font-bold uppercase gold-text-gradient transition-all duration-500 ${isScrolled ? "text-xl" : "text-2xl"}`}>
            GODS & KINGS
          </div>
        </div>

        <div className="flex gap-8 items-center">
          <div className="text-[9px] tracking-[0.3em] font-medium uppercase opacity-60 hover:opacity-100 transition-opacity cursor-pointer hidden lg:block">The System</div>
          <div className="text-[9px] tracking-[0.3em] font-medium uppercase opacity-60 hover:opacity-100 transition-opacity cursor-pointer hidden lg:block">Pillars</div>
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="flex items-center gap-3 text-[10px] tracking-[0.3em] font-bold uppercase text-gold cursor-pointer border border-gold/20 px-6 py-3 rounded-full hover:bg-gold hover:text-ink transition-all group"
          >
            <span>Menu</span>
          </button>
        </div>
      </motion.nav>

      <MenuDrawer isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
};

const Hero = () => {
  const [currentRegion, setCurrentRegion] = useState(0);
  const regions = [
    { name: "Arctic Glaciers", img: "https://images.unsplash.com/photo-1473081556163-2a17de81fc97?auto=format&fit=crop&q=80&w=2000" },
    { name: "Amazon Rainforest", img: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=2000" },
    { name: "African Desert", img: "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&q=80&w=2000" },
    { name: "Middle East", img: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=2000" },
    { name: "European Fields", img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=2000" },
    { name: "Ayurvedic India", img: "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&q=80&w=2000" },
    { name: "Korean Labs", img: "https://images.unsplash.com/photo-1579154273821-0a672398146d?auto=format&fit=crop&q=80&w=2000" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentRegion((prev) => (prev + 1) % regions.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Sequence */}
      {regions.map((region, idx) => (
        <motion.div
          key={region.name}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ 
            opacity: currentRegion === idx ? 0.6 : 0,
            scale: currentRegion === idx ? 1 : 1.1
          }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={region.img} 
            alt={region.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      ))}
      
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-transparent to-ink z-10" />

      {/* Content Overlay */}
      <div className="relative z-20 text-center px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, ...SECTION_TRANSITION }}
          className="mb-12"
        >
          <div className="text-gold/40 text-[12px] tracking-[0.8em] uppercase font-bold mb-4">The Pinnacle of Skincare</div>
          <div className="h-[1px] w-24 bg-gold/20 mx-auto" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, ...SECTION_TRANSITION }}
          className="text-4xl md:text-7xl font-serif tracking-tighter leading-[0.9] mb-6 gold-text-gradient"
        >
          FORGED FROM CIVILIZATIONS.<br />
          PERFECTED BY SCIENCE.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="text-[10px] tracking-[0.5em] uppercase font-medium mb-12 opacity-60"
        >
          Powered by ARCS™
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ delay: 1.5, ...SECTION_TRANSITION }}
          className="px-10 py-4 border border-gold/30 rounded-full text-[11px] tracking-[0.3em] uppercase font-semibold hover:bg-gold hover:text-ink transition-all duration-500"
        >
          Join the Founder's List
        </motion.button>
      </div>

      {/* Region Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-30">
        {regions.map((_, idx) => (
          <div 
            key={idx}
            className={`h-[1px] transition-all duration-1000 ${currentRegion === idx ? 'w-8 bg-gold' : 'w-4 bg-white/20'}`}
          />
        ))}
      </div>
    </section>
  );
};

const BrandStatement = () => (
  <section className="py-32 px-8 flex justify-center items-center bg-ink">
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={SECTION_TRANSITION}
      className="max-w-3xl text-center"
    >
      <p className="text-2xl md:text-4xl font-serif leading-relaxed italic opacity-90">
        "GODS & KINGS is a modern system of skin discipline. Built from seven regions of the world and unified through advanced bioscience, each formula is designed to elevate, restore, and refine. This is not routine. This is ritual."
      </p>
      <div className="mt-12 h-[1px] w-24 bg-gold/30 mx-auto" />
    </motion.div>
  </section>
);

const TheSystem = () => (
  <section className="py-32 px-8 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full cinematic-gradient opacity-30 pointer-events-none" />
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={SECTION_TRANSITION}
      >
        <span className="text-gold text-[10px] tracking-[0.4em] uppercase font-bold mb-4 block">The System</span>
        <h2 className="text-5xl md:text-7xl font-serif mb-8 leading-none">ARCS™</h2>
        <p className="text-gold/80 text-lg mb-8 font-medium">Adaptive Regenerative Complex System</p>
        <p className="text-paper/60 text-lg leading-relaxed max-w-xl">
          A unified approach to skincare, combining ancient botanical intelligence with modern scientific formulation. Each product works as part of a system — not in isolation — to support the skin’s natural strength, balance, and long-term resilience.
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={SECTION_TRANSITION}
        className="relative aspect-square glass-panel rounded-2xl flex items-center justify-center"
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <Shield size={300} strokeWidth={0.5} className="text-gold" />
        </div>
        <div className="text-center z-10 px-12">
          <Globe className="mx-auto mb-6 text-gold" size={48} />
          <h3 className="text-2xl font-serif mb-4 italic">Global Intelligence</h3>
          <p className="text-sm text-paper/40 leading-relaxed">
            Sourcing the most potent bio-actives from 7 distinct biomes, refined through cellular-level extraction.
          </p>
        </div>
      </motion.div>
    </div>
  </section>
);

const HeroProduct = () => (
  <section className="py-32 px-8 bg-charcoal/30">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={SECTION_TRANSITION}
        className="w-full md:w-1/2 relative"
      >
        <div className="absolute inset-0 bg-gold/10 blur-[120px] rounded-full" />
        <img 
          src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=1000" 
          alt="Sentinel Eye Defense Matrix" 
          className="relative z-10 w-full h-auto rounded-lg shadow-2xl"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={SECTION_TRANSITION}
        className="w-full md:w-1/2"
      >
        <span className="text-gold text-[10px] tracking-[0.4em] uppercase font-bold mb-4 block">Hero Product</span>
        <h2 className="text-6xl font-serif mb-2">SENTINEL™</h2>
        <h3 className="text-xl text-gold/60 font-medium mb-8 tracking-widest">EYE DEFENSE MATRIX</h3>
        <p className="text-paper/70 text-lg mb-10 leading-relaxed">
          A targeted eye treatment engineered to reduce visible fatigue and reinforce the most delicate area of the face.
        </p>
        <ul className="space-y-4 mb-12">
          {[
            "Reduces the appearance of puffiness",
            "Smooths fine lines",
            "Hydrates and strengthens skin barrier",
            "Brightens tired-looking eyes",
            "Supports long-term skin resilience"
          ].map((benefit, i) => (
            <li key={i} className="flex items-center gap-4 text-sm font-medium opacity-80">
              <div className="h-[1px] w-4 bg-gold" />
              {benefit}
            </li>
          ))}
        </ul>
        <button className="group flex items-center gap-4 text-[11px] tracking-[0.3em] uppercase font-bold text-gold hover:text-paper transition-colors">
          Explore the Formula <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
        </button>
      </motion.div>
    </div>
  </section>
);

const ProductSystem = () => {
  const products = [
    {
      name: "CODE ZERO™",
      subtitle: "PURIFYING FOAM CLEANSER",
      meta: "120 mL — Foaming Pump",
      desc: "A purifying first step designed to cleanse deeply without stripping the skin.",
      img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=600"
    },
    {
      name: "DIVINIUM™",
      subtitle: "PM BIO-RECODE FACE SERUM",
      meta: "40 mL — Dropper",
      desc: "A nocturnal oil-based serum designed to replenish and restore.",
      img: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=600"
    },
    {
      name: "SENTINEL™",
      subtitle: "EYE DEFENSE MATRIX",
      meta: "15 mL — Airless Pump",
      desc: "A targeted eye treatment for fatigue and defense.",
      img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <section className="py-32 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-5xl font-serif mb-4">THE SYSTEM</h2>
          <p className="text-[10px] tracking-[0.5em] uppercase opacity-40">Cleanse → Recode → Defend</p>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {products.map((product, idx) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, ...SECTION_TRANSITION }}
              className="group"
            >
              <div className="aspect-[3/4] overflow-hidden mb-8 bg-charcoal rounded-sm relative">
                <img 
                  src={product.img} 
                  alt={product.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-ink/20 group-hover:bg-transparent transition-colors duration-700" />
              </div>
              <p className="text-gold text-[9px] tracking-[0.3em] font-bold mb-2">{product.meta}</p>
              <h3 className="text-2xl font-serif mb-1">{product.name}</h3>
              <p className="text-[10px] tracking-widest opacity-50 mb-4">{product.subtitle}</p>
              <p className="text-sm text-paper/60 leading-relaxed mb-6">{product.desc}</p>
              <button className="text-[10px] tracking-[0.2em] font-bold border-b border-gold/20 pb-1 hover:border-gold transition-colors">
                View Details
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PillarCard = ({ pillar, index, progress }: any) => {
  // Calculate relative progress for this specific card
  const start = index * 0.1;
  const end = start + 0.5;
  
  // Clamp values to [0, 1] and ensure they are strictly increasing to avoid Web Animations API errors
  const range = [
    Math.max(0, Math.min(0.9997, start - 0.1)),
    Math.max(0.0001, Math.min(0.9998, start)),
    Math.max(0.0002, Math.min(0.9999, end)),
    Math.max(0.0003, Math.min(1, end + 0.1))
  ];

  // Ensure strict monotonicity
  if (range[1] <= range[0]) range[1] = range[0] + 0.0001;
  if (range[2] <= range[1]) range[2] = range[1] + 0.0001;
  if (range[3] <= range[2]) range[3] = range[2] + 0.0001;
  
  const opacity = useTransform(
    progress, 
    range, 
    [index === 0 ? 1 : 0, 1, 1, 0]
  );
  
  const scale = useTransform(
    progress, 
    range, 
    [0.95, 1, 1, 0.95]
  );
  
  // Ensure imgY range is also valid and monotonic
  const imgYRange = [
    Math.max(0, Math.min(0.9999, start)),
    Math.max(0.0001, Math.min(1, end))
  ];
  if (imgYRange[1] <= imgYRange[0]) imgYRange[1] = imgYRange[0] + 0.0001;

  const imgY = useTransform(progress, imgYRange, ["-10%", "10%"]);

  return (
    <motion.div 
      style={{ scale, opacity }}
      className="flex-shrink-0 w-[260px] md:w-[380px] group cursor-pointer relative"
    >
      {/* Background Number */}
      <div className="absolute top-1/2 left-1/2 -translate-x-[70%] -translate-y-1/2 text-[200px] font-serif font-bold text-white/[0.03] pointer-events-none z-0 select-none">
        0{index + 1}
      </div>
      
      <div className="aspect-[10/15] bg-charcoal overflow-hidden rounded-sm relative z-10 border border-white/5 shadow-2xl">
        <motion.img 
          style={{ y: imgY, scale: 1.2 }}
          src={pillar.img} 
          alt={pillar.name} 
          className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
        <div className="absolute bottom-8 left-8 right-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, ...SECTION_TRANSITION }}
          >
            <p className="text-[7px] tracking-[0.4em] uppercase font-bold text-gold mb-1">{pillar.biome}</p>
            <h3 className="text-3xl md:text-4xl font-serif leading-none">{pillar.name}</h3>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

const Pillars = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  // Start moving after 10% scroll and finish at 90%
  const x = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "-55%"]);

  const pillars = [
    { name: "Canada", biome: "Arctic Glaciers", img: "https://images.unsplash.com/photo-1473081556163-2a17de81fc97?auto=format&fit=crop&q=80&w=1000" },
    { name: "South America", biome: "Amazon", img: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=1000" },
    { name: "Africa", biome: "Sahara", img: "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&q=80&w=1000" },
    { name: "Europe", biome: "Alps", img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1000" },
    { name: "Middle East", biome: "Oasis", img: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=1000" },
    { name: "India", biome: "Ayurveda", img: "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&q=80&w=1000" },
    { name: "Korea", biome: "Bioscience", img: "https://images.unsplash.com/photo-1579154273821-0a672398146d?auto=format&fit=crop&q=80&w=1000" }
  ];

  return (
    <section ref={targetRef} className="relative h-[500vh] bg-ink">
      <div className="sticky top-0 h-screen flex flex-col overflow-hidden py-8">
        <div className="px-8 mb-2 max-w-7xl mx-auto w-full z-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={SECTION_TRANSITION}
            className="relative"
          >
            <h2 className="text-5xl md:text-7xl font-serif gold-text-gradient leading-none mb-4 block py-2">THE 7 PILLARS</h2>
            <p className="text-gold text-[8px] tracking-[0.6em] uppercase font-bold opacity-60">Sourced from the world. Unified by science.</p>
          </motion.div>
        </div>

        <div className="flex-grow flex items-center">
          <motion.div style={{ x }} className="flex gap-10 md:gap-16 px-[10vw]">
            {pillars.map((pillar, idx) => (
              <PillarCard key={pillar.name} pillar={pillar} index={idx} progress={scrollYProgress} />
            ))}
          </motion.div>
        </div>

        {/* Progress Indicator */}
        <div className="px-8 mt-auto pb-6 max-w-4xl mx-auto w-full flex items-center gap-6 z-30">
          <span className="text-[8px] font-mono text-gold/40">01</span>
          <div className="flex-grow h-[1px] bg-white/5 relative">
            <motion.div 
              style={{ scaleX: scrollYProgress }}
              className="absolute top-0 left-0 h-full w-full bg-gold/60 origin-left"
            />
          </div>
          <span className="text-[8px] font-mono text-gold/40">07</span>
        </div>
      </div>
    </section>
  );
};

const Newsletter = () => (
  <section className="py-48 px-8 bg-ink relative">
    <div className="absolute inset-0 cinematic-gradient opacity-20 pointer-events-none" />
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={SECTION_TRANSITION}
      className="max-w-3xl mx-auto text-center relative z-10"
    >
      <h2 className="text-5xl md:text-7xl font-serif mb-8 gold-text-gradient">JOIN THE FOUNDER’S LIST</h2>
      <p className="text-paper/60 text-lg mb-12 leading-relaxed">
        Be the first to access the system. Early access. Private release. Limited availability.
      </p>
      
      <form className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto">
        <input 
          type="email" 
          placeholder="ENTER YOUR EMAIL" 
          className="flex-grow bg-charcoal/50 border border-gold/20 rounded-full px-8 py-4 text-[11px] tracking-[0.2em] focus:outline-none focus:border-gold transition-colors"
        />
        <button 
          type="submit"
          className="bg-gold text-ink rounded-full px-10 py-4 text-[11px] tracking-[0.3em] font-bold hover:bg-paper transition-colors"
        >
          JOIN
        </button>
      </form>
    </motion.div>
  </section>
);

const Footer = () => (
  <footer className="py-20 px-8 border-t border-gold/10 bg-ink">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
      <div className="text-center md:text-left">
        <h2 className="text-2xl font-serif tracking-widest mb-2">GODS & KINGS</h2>
        <p className="text-[10px] tracking-[0.5em] opacity-40">REGNUM AETERNUM</p>
      </div>
      
      <div className="flex gap-12 text-[10px] tracking-[0.3em] font-medium uppercase opacity-60">
        <a href="#" className="hover:text-gold transition-colors">Privacy</a>
        <a href="#" className="hover:text-gold transition-colors">Terms</a>
        <a href="#" className="hover:text-gold transition-colors">Contact</a>
      </div>
      
      <div className="text-[10px] tracking-[0.3em] opacity-40">
        © 2026 GODS & KINGS. ALL RIGHTS RESERVED.
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <main className="relative">
      <div className="grain-overlay" />
      <Navbar />
      <Hero />
      <BrandStatement />
      <TheSystem />
      <HeroProduct />
      <ProductSystem />
      <Pillars />
      <Newsletter />
      <Footer />
    </main>
  );
}
