"use client";

import React, { useState, useEffect, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  Sparkles, 
  MessageSquare,
  ChevronRight,
  CheckCircle2 as CheckCircle,
  ArrowLeft
} from "lucide-react";
import ProductCard from "@/components/ecommerce/ProductCard";
import { DynamicCrystalProduct } from "@/lib/crystals-sheet";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const WHATSAPP_NUMBER = "919316356317";
const FALLBACK_IMAGE = "/images/services/crystal_bracelets.png";

function isRemoteDriveImage(src: string): boolean {
  return (
    src.startsWith("https://lh3.googleusercontent.com") ||
    src.startsWith("https://drive.google.com")
  );
}

export default function ProductDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const [crystals, setCrystals] = useState<DynamicCrystalProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});
  const [selectedSize, setSelectedSize] = useState("8mm");
  const [customIntentNote, setCustomIntentNote] = useState("");
  const [activeTab, setActiveTab] = useState<"benefits" | "specs" | "care">("benefits");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch("/api/crystals", { cache: "no-store" });
        const data = await res.json();
        if (active && res.ok && data.success) {
          setCrystals(data.items || []);
        }
      } catch (err) {
        console.error("Error loading crystal details:", err);
      } finally {
        if (active) setIsLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const product = crystals.find((p) => p.slug === resolvedParams.slug);

  if (isLoading) {
    return (
      <div className="bg-cream-white min-h-screen">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-16 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 animate-pulse">
          <div className="lg:col-span-6 aspect-square rounded-3xl bg-light-gray/30" />
          <div className="lg:col-span-6 space-y-4 pt-4">
            <div className="h-4 w-32 bg-light-gray/40 rounded-full" />
            <div className="h-10 w-3/4 bg-light-gray/40 rounded-2xl" />
            <div className="h-24 w-full bg-light-gray/30 rounded-2xl" />
            <div className="h-12 w-full bg-light-gray/40 rounded-full" />
          </div>
        </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-6 pt-32 pb-24 text-center space-y-5 min-h-[70vh] flex flex-col items-center justify-center">
        <Sparkles size={36} className="text-forest-green opacity-60" />
        <h1 className="font-heading text-2xl md:text-3xl font-bold text-deep-charcoal">
          Crystal Item Not Found
        </h1>
        <p className="text-xs md:text-sm text-medium-gray max-w-md">
          This crystal item may have been updated or disabled in the catalog. Explore all active crystals below.
        </p>
        <Link
          href="/services/crystal-products"
          className="inline-flex items-center space-x-2 bg-forest-green text-cream-white text-xs font-bold px-6 py-3 rounded-full hover:bg-forest-green/95 transition-all"
        >
          <ArrowLeft size={14} />
          <span>Back to Crystal Products</span>
        </Link>
      </div>
    );
  }

  const relatedProducts = crystals
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const activeImageSrc = brokenImages[selectedImageIdx]
    ? FALLBACK_IMAGE
    : product.images[selectedImageIdx] || product.thumbnail || FALLBACK_IMAGE;

  const buildWhatsAppUrl = () => {
    const parts = [
      `Hi Dr. Niyati, I would like to know more about "${product.name}" (${product.categoryName}).`,
    ];
    if (product.beadSize) {
      parts.push(`Preferred Bead Size: ${selectedSize}.`);
    }
    if (customIntentNote.trim()) {
      parts.push(`Personal Intention / Note: ${customIntentNote.trim()}.`);
    }
    parts.push("Could you please share more details and guidance?");
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(parts.join(" "))}`;
  };

  return (
    <div className="pb-24 space-y-16 text-left bg-cream-white min-h-screen">
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-28 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-2 text-xs text-medium-gray">
          <Link href="/" className="hover:text-forest-green">Home</Link>
          <ChevronRight size={12} />
          <Link href="/services/crystal-products" className="hover:text-forest-green">Crystal Products</Link>
          <ChevronRight size={12} />
          <span className="text-forest-green font-semibold line-clamp-1">{product.name}</span>
        </div>

        <Link
          href="/services/crystal-products"
          className="inline-flex items-center space-x-1.5 text-xs font-semibold text-forest-green hover:text-warm-gold transition-colors"
        >
          <ArrowLeft size={13} />
          <span>Back to Crystal Collection</span>
        </Link>
      </div>

      {/* CRYSTAL OVERVIEW SECTION */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Gallery Column */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-white border border-light-gray/40 shadow-premium-soft">
              <Image
                src={activeImageSrc}
                alt={product.name}
                fill
                priority
                unoptimized={isRemoteDriveImage(activeImageSrc)}
                onError={() =>
                  setBrokenImages((prev) => ({ ...prev, [selectedImageIdx]: true }))
                }
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 600px"
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col space-y-2 z-10">
                {product.reikiAttuned && (
                  <span className="px-3 py-1 rounded-full bg-warm-gold text-deep-charcoal text-xs font-bold tracking-wider uppercase flex items-center space-x-1.5 shadow-premium-soft">
                    <Sparkles size={12} className="text-white" />
                    <span>Reiki Master Attuned</span>
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => {
                  const thumbSrc = brokenImages[idx] ? FALLBACK_IMAGE : img;
                  return (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIdx(idx)}
                      className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 cursor-pointer ${
                        selectedImageIdx === idx ? "border-forest-green scale-105" : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={thumbSrc}
                        alt=""
                        fill
                        unoptimized={isRemoteDriveImage(thumbSrc)}
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [idx]: true }))
                        }
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Info & WhatsApp Inquiry Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-forest-green uppercase tracking-wider">
                <span>{product.categoryName}</span>
                <span>•</span>
                <span>Crystal Type: {product.crystalType}</span>
                {product.availability && (
                  <>
                    <span>•</span>
                    <span className="bg-forest-green/10 px-2.5 py-0.5 rounded-full text-[10px]">
                      {product.availability}
                    </span>
                  </>
                )}
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl font-bold text-deep-charcoal leading-tight">
                {product.name}
              </h1>
            </div>

            {/* Description */}
            <div className="py-4 border-y border-light-gray/30 space-y-3">
              <p className="text-xs sm:text-sm text-deep-charcoal/85 leading-relaxed font-medium">
                {product.shortDesc}
              </p>
              {product.description && product.description !== product.shortDesc && (
                <p className="text-xs sm:text-sm text-medium-gray leading-relaxed">
                  {product.description}
                </p>
              )}
            </div>

            {/* Crystal Type & Intention Badges */}
            <div className="space-y-2">
              <span className="text-[11px] font-semibold text-medium-gray uppercase tracking-wider block">
                Crystal &amp; Intention Tags
              </span>
              <div className="flex flex-wrap gap-2">
                <span className="bg-forest-green/10 text-forest-green text-xs font-semibold px-3 py-1 rounded-full">
                  {product.crystalType}
                </span>
                {product.intention.map((intn) => (
                  <span key={intn} className="bg-warm-gold/20 text-deep-charcoal text-xs font-semibold px-3 py-1 rounded-full">
                    {intn}
                  </span>
                ))}
              </div>
            </div>

            {/* Optional Bead Size Preference */}
            {product.beadSize && (
              <div className="space-y-2">
                <span className="text-[11px] font-semibold text-medium-gray uppercase tracking-wider block">
                  Preferred Bead Diameter (Optional)
                </span>
                <div className="flex space-x-3">
                  {["6mm", "8mm", "10mm"].map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        selectedSize === size
                          ? "bg-forest-green text-cream-white border-forest-green shadow-premium-soft"
                          : "bg-white text-deep-charcoal border-light-gray/60 hover:border-forest-green/40"
                      }`}
                    >
                      {size} {size === "8mm" && "(Standard)"}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Custom Name / Intention Input Note */}
            <div className="space-y-1.5 bg-white p-4 rounded-2xl border border-light-gray/40">
              <label className="text-xs font-semibold text-deep-charcoal flex items-center justify-between">
                <span>Your Question or Intention Note (Optional)</span>
                <span className="text-[10px] text-forest-green font-medium">Included in WhatsApp message</span>
              </label>
              <input
                type="text"
                placeholder="e.g. For stress relief, career clarity, or custom Reiki attunement..."
                value={customIntentNote}
                onChange={(e) => setCustomIntentNote(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-light-gray/60 focus:outline-none focus:border-forest-green bg-off-white"
              />
            </div>

            {/* Primary WhatsApp CTA */}
            <div className="space-y-3 pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xs md:text-sm tracking-wider uppercase shadow-premium-soft hover:shadow-premium-medium flex items-center justify-center space-x-2.5 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <MessageSquare size={17} />
                <span>Know More on WhatsApp</span>
              </a>
              <p className="text-[11px] text-center text-medium-gray">
                Connect directly with Dr. Niyati Rana (+91 93163 56317) for personalized crystal guidance &amp; details.
              </p>
            </div>

            {/* Trust Assurances */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-light-gray/30 text-xs text-medium-gray">
              <div className="flex items-center space-x-2">
                <ShieldCheck size={16} className="text-forest-green shrink-0" />
                <span>100% Authentic Natural Gemstone</span>
              </div>
              <div className="flex items-center space-x-2">
                <Sparkles size={16} className="text-forest-green shrink-0" />
                <span>Reiki Cleansed &amp; Programmed</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DETAILED INFORMATION TABS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-light-gray/40 shadow-premium-soft space-y-8">
          {/* Tab Navigation */}
          <div className="flex border-b border-light-gray/30 space-x-8 overflow-x-auto pb-2">
            {[
              { id: "benefits", label: "Healing & Energetic Highlights" },
              { id: "specs", label: "Specifications & Details" },
              { id: "care", label: "Cleansing & Charging Guide" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`text-xs md:text-sm font-semibold whitespace-nowrap pb-3 transition-colors relative cursor-pointer ${
                  activeTab === tab.id
                    ? "text-forest-green"
                    : "text-medium-gray hover:text-deep-charcoal"
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="productTabIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-forest-green"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="pt-2 text-xs md:text-sm text-medium-gray leading-relaxed">
            {activeTab === "benefits" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.healingBenefits.map((benefit, i) => (
                    <div key={i} className="flex items-start space-x-3 bg-off-white p-4 rounded-2xl border border-light-gray/30">
                      <CheckCircle size={16} className="text-forest-green flex-shrink-0 mt-0.5" />
                      <span className="text-deep-charcoal font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>

                {product.affirmation && (
                  <div className="bg-gradient-to-r from-sage-green/20 via-cream-white to-warm-gold/15 p-6 rounded-2xl border border-warm-gold/30 space-y-2">
                    <span className="text-[10px] font-bold text-forest-green uppercase tracking-widest block">
                      Daily Alignment Affirmation
                    </span>
                    <p className="font-heading text-base md:text-lg italic font-bold text-deep-charcoal">
                      &quot;{product.affirmation}&quot;
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === "specs" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-off-white p-4 rounded-xl space-y-1 border border-light-gray/30">
                  <span className="text-[11px] text-medium-gray">Crystal Type</span>
                  <p className="font-semibold text-deep-charcoal">{product.crystalType}</p>
                </div>
                <div className="bg-off-white p-4 rounded-xl space-y-1 border border-light-gray/30">
                  <span className="text-[11px] text-medium-gray">Category</span>
                  <p className="font-semibold text-deep-charcoal">{product.categoryName}</p>
                </div>
                <div className="bg-off-white p-4 rounded-xl space-y-1 border border-light-gray/30">
                  <span className="text-[11px] text-medium-gray">Availability</span>
                  <p className="font-semibold text-deep-charcoal">{product.availability}</p>
                </div>
                <div className="bg-off-white p-4 rounded-xl space-y-1 border border-light-gray/30">
                  <span className="text-[11px] text-medium-gray">Origin</span>
                  <p className="font-semibold text-deep-charcoal">{product.origin}</p>
                </div>
                <div className="bg-off-white p-4 rounded-xl space-y-1 border border-light-gray/30">
                  <span className="text-[11px] text-medium-gray">Grade &amp; Quality</span>
                  <p className="font-semibold text-deep-charcoal">Grade-A Certified Natural Mineral</p>
                </div>
                <div className="bg-off-white p-4 rounded-xl space-y-1 border border-light-gray/30">
                  <span className="text-[11px] text-medium-gray">Energization</span>
                  <p className="font-semibold text-deep-charcoal">Usui Reiki &amp; Full-Moon Charged</p>
                </div>
              </div>
            )}

            {activeTab === "care" && (
              <div className="space-y-4">
                <p className="text-deep-charcoal font-medium">
                  {product.cleansingMethod}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-2xl bg-off-white border border-light-gray/30 space-y-1.5">
                    <span className="font-bold text-forest-green block">1. Monthly Moon Bath</span>
                    <p className="text-xs text-medium-gray">Place on your windowsill under full moonlight for 4-6 hours to reset charges.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-off-white border border-light-gray/30 space-y-1.5">
                    <span className="font-bold text-forest-green block">2. Selenite Slab</span>
                    <p className="text-xs text-medium-gray">Rest your crystal on a Selenite plate overnight to dissolve daily workplace static.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-off-white border border-light-gray/30 space-y-1.5">
                    <span className="font-bold text-forest-green block">3. Keep Dry from Chemicals</span>
                    <p className="text-xs text-medium-gray">Avoid perfumes, chlorine pools, and harsh detergents to preserve natural gemstone polish.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* RELATED CRYSTALS */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 lg:px-8 space-y-6">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-forest-green uppercase tracking-widest block">
              Explore More
            </span>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-deep-charcoal">
              Other Crystals in Our Collection
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} viewMode="card" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
