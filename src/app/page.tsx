"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Heart, 
  Sparkles, 
  Activity, 
  Globe, 
  MessageSquare, 
  Star, 
  Check, 
  ArrowRight,
  CheckCircle2,
  ChevronDown
} from "lucide-react";
import ScrollReveal from "@/components/animations/ScrollReveal";
import CounterAnimation from "@/components/animations/CounterAnimation";
import IntroAnimation from "@/components/animations/IntroAnimation";
import HomeHero from "@/components/home/HomeHero";
import { useIntroComplete } from "@/hooks/useIntroComplete";

// Services Data
const servicesList = [
  {
    name: "Homeopathy Consultation",
    desc: "Constitutional remedies targeting chronic and acute ailments at their energetic root.",
    icon: Sparkles,
    color: "bg-forest-green/10 text-forest-green border-forest-green/20",
    href: "/services/homeopathy",
    benefits: ["Root cause analysis", "Zero side effects", "Safe for children & elderly"],
    image: "/images/services/homeography_remedy.png"
  },
  {
    name: "Reiki Healing",
    desc: "Universal life force energy channeling to dissolve emotional blockages and rebalance chakras.",
    icon: Heart,
    color: "bg-soft-lavender text-deep-charcoal border-soft-lavender/30",
    href: "/services/reiki-healing",
    benefits: ["Deep stress reduction", "Chakra purification", "Emotional trauma release"],
    image: "/images/services/reiki_healing.png"
  },
  {
    name: "Lama Fera Healing",
    desc: "Ancient Buddhist energy grid therapy for deep psychic shielding and chronic illness recovery.",
    icon: Activity,
    color: "bg-rose-gold/15 text-rose-gold border-rose-gold/30",
    href: "/services/lama-fera",
    benefits: ["Psychic protection", "Negative energy clearing", "Rapid physical repair"],
    image: "/images/services/lama_fera.png"
  },
  {
    name: "Tarot Card Reading",
    desc: "Intuitive divination mapping life transitions, relationships, and hidden pathways.",
    icon: Sparkles,
    color: "bg-purple-900/10 text-purple-950 border-purple-950/20",
    href: "/services/tarot-reading",
    benefits: ["Clarity on life decisions", "Spiritual guidance", "Timeline insights"],
    image: "/images/services/tarot_reading.png"
  },
  {
    name: "Crystal Products",
    desc: "Custom gemstone therapy jewelry activated with Reiki parameters for daily energetic support.",
    icon: Sparkles,
    color: "bg-celestial-blue/10 text-celestial-blue border-celestial-blue/20",
    href: "/services/crystal-products",
    benefits: ["Aura support", "High vibrational crystals", "Reiki activated"],
    image: "/images/services/crystal_bracelets.png"
  }
];

// Conditions Data
const conditionsList = [
  { name: "Renal Stone & Calculi", desc: "Dissolving kidney stones naturally using specific homeopathic formulations." },
  { name: "Gallstone & Biliary Issues", desc: "Non-surgical, constitution-based support for gallbladder health." },
  { name: "Thyroid Disorders", desc: "Balancing hormonal secretions and reducing dependency on daily pills." },
  { name: "Diabetes Management", desc: "Improving pancreatic response and insulin reception holistically." },
  { name: "Hypertension & BP Control", desc: "Reversing cardiac strain and systemic vascular resistance." },
  { name: "Allergies & Sensitivities", desc: "Modifying hyperactive immune responses without antihistamines." },
  { name: "Migraine & Headaches", desc: "Eliminating neuralgic pain triggers and vascular spasms." },
  { name: "Gastric & Digestive Issues", desc: "Resolving IBS, severe acidity, bloating, and leaky gut." },
  { name: "Joint Pain & Arthritis", desc: "Reducing inflammatory markers and improving synovial lubrication." },
  { name: "Hair Fall & Alopecia", desc: "Stimulating follicles through nutritional and stress correction." },
  { name: "Skin Disorders & Eczema", desc: "Treating psoriasis, vitiligo, and dermographism from the inside out." },
  { name: "Child Health & Immunity", desc: "Strengthening pediatric defense mechanisms naturally." },
  { name: "Women's Wellness", desc: "Regulating PCOD/PCOS symptoms and menstrual cycle issues." },
  { name: "Stress & Anxiety", desc: "Calming nervous system hyper-arousal using integrative energy therapies." },
  { name: "Chronic Fatigue", desc: "Restoring physical vitality and mitochondrial ATP conversion." },
  { name: "Sleep Disorders", desc: "Inducing deep, delta-wave sleep through holistic relaxation." }
];

// Testimonials Data
const testimonialsList = [
  {
    quote: "My joint pain disappeared in 6 weeks!",
    text: "Dr. Niyati's personalized homeopathy treatment completely transformed my mobility. I can now play with my grandchildren without pain. Her care is truly exceptional.",
    author: "Rajesh Kumar, 52",
    condition: "Chronic Joint Pain",
    service: "Homeopathy Consultation",
    years: "Patient since 2021",
    rating: 5
  },
  {
    quote: "Reiki sessions changed my life's energy",
    text: "The Reiki healing sessions gave me peace I've never experienced. Combined with her guidance, I've regained my confidence and life purpose.",
    author: "Priya Sharma, 35",
    condition: "Stress & Anxiety",
    service: "Reiki Healing",
    years: "Patient since 2022",
    rating: 5
  },
  {
    quote: "Finally, someone who listens and understands",
    text: "Dr. Niyati didn't just treat my thyroid; she addressed my stress and lifestyle. Her holistic approach is rare, compassionate, and genuine.",
    author: "Amit Patel, 48",
    condition: "Thyroid & Stress",
    service: "Integrated Healing",
    years: "Patient since 2020",
    rating: 5
  }
];

// FAQs Data
const faqsList = [
  {
    q: "How does homeopathy work, and is it scientifically validated?",
    a: "Homeopathy operates on the principle of 'like cures like,' stimulating the body's self-healing mechanisms using highly diluted, energized natural remedies. It has been trusted clinically worldwide for over 200 years to successfully treat chronic conditions."
  },
  {
    q: "Can I combine Reiki and Homeopathy in the same treatment course?",
    a: "Absolutely. Homeopathy acts on the physical and subtle constitutional levels, while Reiki adjusts the energetic chakra grids. They complement each other beautifully to accelerate total healing."
  },
  {
    q: "What is Lama Fera and how does it differ from Reiki?",
    a: "Lama Fera is a direct Buddhist healing energy system that utilizes specific mantras and symbols. While Reiki is soft, nurturing, and flows naturally where needed, Lama Fera is highly targeted, intense, and exceptionally effective for clearing severe negative patterns, astral blockages, and deep physical trauma."
  },
  {
    q: "How do I choose the correct custom crystal product?",
    a: "During a consultation, Dr. Rana assesses your energy fields and life circumstances. We then construct a customized gemstone profile (using crystals like Amethyst for calming, Citrine for abundance, etc.) and program it with Reiki symbols specifically tuned to your aura."
  },
  {
    q: "Do you offer secure online consultations for international patients?",
    a: "Yes. Over 40% of our patient base is global. We conduct secure online sessions via video calls and courier personalized homeopathic remedies worldwide."
  }
];

export default function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { showIntro, heroReady, handleIntroComplete } = useIntroComplete();

  // Auto advance testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonialsList.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {showIntro && (
          <IntroAnimation onComplete={handleIntroComplete} />
        )}
      </AnimatePresence>

      <div className={`pb-20 transition-opacity duration-700 ${showIntro ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
      {/* 1. HERO SECTION */}
      <HomeHero ready={heroReady} />

      <div className="space-y-20">
      {/* 2. COMPACT TRUST STATS SECTION — Editorial Ivory & Forest Glass Theme */}
      <section className="relative z-30 -mt-6 lg:-mt-10 max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 pb-2">
        <ScrollReveal direction="fade" duration={0.7}>
          <div className="relative overflow-hidden rounded-2xl sm:rounded-full bg-[#FAF6EC]/92 backdrop-blur-xl border border-warm-gold/25 shadow-[0_14px_36px_rgba(7,61,45,0.06),inset_0_1px_0_rgba(255,255,255,0.85)] px-4 py-4 sm:px-6 sm:py-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x divide-warm-gold/20">
              {/* Stat 1 */}
              <div className="flex items-center justify-center lg:justify-center gap-3 px-2 py-1 text-left">
                <div className="w-9 h-9 rounded-full bg-forest-green/[0.08] border border-warm-gold/30 flex items-center justify-center text-forest-green shrink-0">
                  <Heart size={16} strokeWidth={1.75} />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-heading font-bold text-forest-deep tracking-tight leading-none">
                    <CounterAnimation target={15} suffix="+" />
                  </div>
                  <div className="text-[10px] font-semibold text-gold-text uppercase tracking-[0.16em] mt-1">
                    Experience
                  </div>
                </div>
              </div>

              {/* Stat 2 */}
              <div className="flex items-center justify-center lg:justify-center gap-3 px-2 py-1 text-left">
                <div className="w-9 h-9 rounded-full bg-forest-green/[0.08] border border-warm-gold/30 flex items-center justify-center text-gold-text shrink-0">
                  <CheckCircle2 size={16} strokeWidth={1.75} />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-heading font-bold text-forest-deep tracking-tight leading-none">
                    <CounterAnimation target={5000} suffix="+" />
                  </div>
                  <div className="text-[10px] font-semibold text-gold-text uppercase tracking-[0.16em] mt-1">
                    Happy Customers
                  </div>
                </div>
              </div>

              {/* Stat 3 */}
              <div className="flex items-center justify-center lg:justify-center gap-3 px-2 py-1 text-left">
                <div className="w-9 h-9 rounded-full bg-forest-green/[0.08] border border-warm-gold/30 flex items-center justify-center text-forest-green shrink-0">
                  <Sparkles size={16} strokeWidth={1.75} />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-heading font-bold text-forest-deep tracking-tight leading-none">
                    <CounterAnimation target={8} suffix="+" />
                  </div>
                  <div className="text-[10px] font-semibold text-gold-text uppercase tracking-[0.16em] mt-1">
                    Services
                  </div>
                </div>
              </div>

              {/* Stat 4 */}
              <div className="flex items-center justify-center lg:justify-center gap-3 px-2 py-1 text-left">
                <div className="w-9 h-9 rounded-full bg-forest-green/[0.08] border border-warm-gold/30 flex items-center justify-center text-gold-text shrink-0">
                  <Globe size={16} strokeWidth={1.75} />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-heading font-bold text-forest-deep tracking-tight leading-none">
                    <span>Global</span>
                  </div>
                  <div className="text-[10px] font-semibold text-gold-text uppercase tracking-[0.16em] mt-1">
                    Online Consultation
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 3. SERVICES SHOWCASE */}
      <section className="below-fold-section relative bg-[#F2ECE0]/70 py-20 border-y border-warm-gold/20 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 paper-grain opacity-60 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center space-y-14">
          <ScrollReveal direction="up" className="space-y-3.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-text block">
              Holistic Disciplines
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest-deep">
              Core Modalities of Holistic Healing
            </h2>
            <div className="gold-divider w-20 mx-auto" />
            <p className="text-sm md:text-base text-deep-charcoal/75 max-w-xl mx-auto leading-relaxed">
              Our clinic integrates traditional homeopathic principles with mindful energy guidance. Explore our tailored healing pathways.
            </p>
          </ScrollReveal>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {servicesList.map((service, index) => {
              return (
                <ScrollReveal
                  key={service.name}
                  direction="up"
                  delay={index * 0.08}
                  className="flex flex-col h-full bg-[#FDFBF6]/95 rounded-3xl overflow-hidden border border-warm-gold/25 shadow-premium-soft hover:shadow-premium-medium hover:border-forest-green/35 transition-all duration-300 hover:-translate-y-1.5 group"
                >
                  {/* Service Card Image */}
                  <div className="relative h-48 w-full overflow-hidden bg-champagne/40">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      sizes="(max-w-7xl) 100vw, 350px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-forest-deep/15 to-transparent" />
                    <span className="absolute bottom-4 left-6 font-heading text-lg font-bold text-ivory">
                      {service.name}
                    </span>
                  </div>

                  {/* Card Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-6 text-left">
                    <div className="space-y-4">
                      <p className="text-xs text-medium-gray leading-relaxed">
                        {service.desc}
                      </p>
                      
                      <ul className="space-y-2">
                        {service.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-center space-x-2 text-xs text-deep-charcoal/90">
                            <Check size={12} className="text-forest-green shrink-0" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={service.href}
                      className="inline-flex items-center space-x-1.5 text-xs font-semibold tracking-wide text-forest-green hover:text-gold-text transition-colors group-hover:translate-x-1 duration-200"
                    >
                      <span>Explore Therapy</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CONDITIONS TREATED SECTION */}
      <section className="below-fold-section max-w-7xl mx-auto px-6 lg:px-8 py-10 text-center space-y-12">
        <ScrollReveal direction="up" className="space-y-3.5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-text block">
            Areas of Care
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest-deep">
            Areas of Expertise &amp; Focus
          </h2>
          <div className="gold-divider w-20 mx-auto" />
          <p className="text-sm md:text-base text-deep-charcoal/75 max-w-xl mx-auto leading-relaxed">
            Individualized, gentle guidance tailored to chronic sensitivities and long-term constitutional balance.
          </p>
        </ScrollReveal>

        {/* Conditions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
          {conditionsList.map((cond, index) => (
            <ScrollReveal
              key={cond.name}
              direction="up"
              delay={(index % 4) * 0.05}
              className="bg-[#FDFBF6]/95 hover:bg-champagne/25 border border-warm-gold/20 hover:border-forest-green/30 rounded-2xl p-5 shadow-premium-soft transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="flex items-start space-x-3">
                <CheckCircle2 size={16} className="text-forest-green mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <h3 className="text-xs font-bold text-forest-deep">{cond.name}</h3>
                  <p className="text-[11px] text-medium-gray leading-relaxed">{cond.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 5. STORY AND PHILOSOPHY */}
      <section className="below-fold-section relative bg-gradient-to-br from-ivory via-[#F5EFE2] to-champagne/45 py-20 border-y border-warm-gold/20 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 paper-grain opacity-50 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6 relative">
            <ScrollReveal direction="right" className="relative w-full max-w-[480px] mx-auto aspect-[4/3] rounded-3xl overflow-hidden shadow-premium-medium border border-warm-gold/30 bg-ivory">
              <Image
                src="/images/services/homeography_remedy.png"
                alt="Clinic apothecary ambiance"
                fill
                sizes="(max-w-7xl) 100vw, 480px"
                className="object-cover"
              />
            </ScrollReveal>
          </div>
          <div className="lg:col-span-6 space-y-6 text-left">
            <ScrollReveal direction="left" className="space-y-2.5">
              <span className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase block">
                Our Core Philosophy
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest-deep leading-tight">
                Dr. Niyati Rana: Holistic Personalised Care
              </h2>
            </ScrollReveal>
            
            <ScrollReveal direction="left" delay={0.1}>
              <p className="text-xs md:text-sm text-medium-gray leading-relaxed">
                Thoughtful wellbeing goes deeper than temporary symptom management. It honors the whole person — emotional equilibrium, daily rhythm, constitutional individuality, and calm energetic balance.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.2} className="border-l-2 border-warm-gold pl-6 py-1.5 italic font-accent text-xl md:text-2xl text-forest-deep">
              &ldquo;Wellbeing flourishes when the physical constitution, quiet mind, and daily energy move in gentle harmony.&rdquo;
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.3} className="space-y-3.5">
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 rounded-full bg-forest-green/10 border border-warm-gold/30 flex items-center justify-center text-forest-green shrink-0 mt-0.5">
                  <Check size={12} />
                </div>
                <p className="text-xs text-deep-charcoal/90">
                  <strong className="text-forest-deep">Integrated Care:</strong> Combining classical homeopathy with soothing restorative practices.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 rounded-full bg-forest-green/10 border border-warm-gold/30 flex items-center justify-center text-forest-green shrink-0 mt-0.5">
                  <Check size={12} />
                </div>
                <p className="text-xs text-deep-charcoal/90">
                  <strong className="text-forest-deep">Patient Clarity:</strong> Calm, unhurried guidance tailored to your sustainable routine.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="below-fold-section max-w-7xl mx-auto px-6 lg:px-8 py-10 text-center space-y-12">
        <ScrollReveal direction="up" className="space-y-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-text block">
            Patient Voices
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest-deep">
            Words From Those We Care For
          </h2>
          <div className="gold-divider w-20 mx-auto" />
        </ScrollReveal>

        {/* Carousel Container */}
        <div className="max-w-3xl mx-auto relative overflow-hidden bg-[#FDFBF6]/95 shadow-premium-medium border border-warm-gold/25 rounded-3xl p-8 md:p-12 min-h-[290px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 text-left"
            >
              <div className="flex space-x-1">
                {[...Array(testimonialsList[activeTestimonial].rating)].map((_, i) => (
                  <Star key={i} size={15} className="fill-warm-gold text-warm-gold" />
                ))}
              </div>

              <h3 className="font-heading text-lg md:text-xl font-bold text-forest-deep italic">
                &ldquo;{testimonialsList[activeTestimonial].quote}&rdquo;
              </h3>

              <p className="text-xs md:text-sm text-medium-gray leading-relaxed">
                {testimonialsList[activeTestimonial].text}
              </p>

              <div className="flex items-center justify-between border-t border-warm-gold/20 pt-4 text-xs">
                <div>
                  <span className="font-bold text-forest-deep block">
                    {testimonialsList[activeTestimonial].author}
                  </span>
                  <span className="text-medium-gray">
                    Focus: {testimonialsList[activeTestimonial].condition}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-forest-green font-semibold block">
                    {testimonialsList[activeTestimonial].service}
                  </span>
                  <span className="text-[10px] text-gold-text font-medium">
                    {testimonialsList[activeTestimonial].years}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2.5 mt-8">
            {testimonialsList.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonial(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  activeTestimonial === idx ? "bg-forest-green w-6" : "bg-warm-gold/35 w-2"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. ACCORDION FAQ SECTION */}
      <section className="below-fold-section max-w-4xl mx-auto px-6 lg:px-8 py-10 space-y-12">
        <ScrollReveal direction="up" className="text-center space-y-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-text block">
            Good to Know
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest-deep">
            Frequently Asked Questions
          </h2>
          <div className="gold-divider w-20 mx-auto" />
        </ScrollReveal>

        <div className="space-y-3.5">
          {faqsList.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <ScrollReveal
                key={index}
                direction="up"
                delay={index * 0.04}
                className="bg-[#FDFBF6]/95 border border-warm-gold/25 rounded-2xl overflow-hidden shadow-premium-soft"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="flex items-center justify-between w-full p-5 sm:p-6 text-left font-semibold text-xs md:text-sm text-forest-deep hover:text-forest-green transition-colors duration-200 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={16}
                    className={`text-gold-text shrink-0 ml-4 transition-transform duration-300 ${isOpen ? "rotate-180 text-forest-green" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: "easeInOut" }}
                      className="border-t border-warm-gold/15 overflow-hidden"
                    >
                      <p className="p-5 sm:p-6 text-xs md:text-[13px] text-medium-gray leading-relaxed bg-champagne/25">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* 8. CALL TO ACTION */}
      <section className="below-fold-section max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal direction="up" className="bg-gradient-to-br from-forest-deep via-forest-green to-[#084A36] rounded-[2.5rem] p-10 md:p-16 text-center text-ivory relative overflow-hidden shadow-premium-medium border border-warm-gold/30">
          {/* Subtle paper grain & warm ambient glow */}
          <div aria-hidden="true" className="absolute inset-0 paper-grain opacity-35 pointer-events-none" />
          <div className="absolute top-0 right-0 w-80 h-80 bg-champagne/10 rounded-full blur-3xl transform translate-x-20 -translate-y-20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-warm-gold/10 rounded-full blur-3xl transform -translate-x-20 translate-y-20 pointer-events-none" />

          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <span className="text-[11px] font-semibold tracking-[0.22em] text-warm-gold uppercase block">
              Begin Your Healing Journey
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight leading-tight text-ivory">
              Cultivate Balance &amp; <br />Calm Vitality
            </h2>
            <p className="text-xs md:text-sm text-ivory/80 leading-relaxed max-w-xl mx-auto">
              Step onto a personalized, compassionate path to wellbeing. Connect with Dr. Niyati Rana&apos;s clinic in Ahmedabad or via private online consultation.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <a
                href="https://wa.me/919316356317?text=Hi%20Dr.%20Niyati,%20I%20would%20like%20to%20book%20a%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2.5 bg-warm-gold hover:bg-champagne text-forest-deep font-semibold px-8 py-4 rounded-full shadow-premium-soft transition-all duration-300 hover:scale-[1.02]"
              >
                <MessageSquare size={16} />
                <span>Book a Consultation</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center space-x-2 bg-ivory/10 text-ivory font-medium px-8 py-4 rounded-full border border-ivory/25 hover:bg-ivory/15 transition-all duration-300"
              >
                <span>Visit Our Clinic</span>
                <ArrowRight size={16} />
              </Link>
            </div>
            
            <div className="pt-5 text-[10px] text-champagne/80 uppercase tracking-[0.2em]">
              WhatsApp Consultation &bull; Ahmedabad Clinic &bull; Global Video Care
            </div>
          </div>
        </ScrollReveal>
      </section>
      </div>
    </div>
    </>
  );
}
