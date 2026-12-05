"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  LayoutGrid,
  List,
  RefreshCw,
  ChevronDown
} from "lucide-react";
import ScrollReveal from "@/components/animations/ScrollReveal";
import CrystalHeroCarousel from "@/components/ecommerce/CrystalHeroCarousel";
import ProductFilter, { DynamicFilterState } from "@/components/ecommerce/ProductFilter";
import ProductGrid from "@/components/ecommerce/ProductGrid";
import MoonPhaseRitual from "@/components/ecommerce/MoonPhaseRitual";
import { DynamicCrystalProduct } from "@/lib/crystals-sheet";

const initialFilters: DynamicFilterState = {
  category: "all",
  intention: "all",
};

const crystalFaqs = [
  {
    q: "How are Dr. Niyati Rana's crystals energized and cleansed?",
    a: "Every single piece undergoes a strict 3-stage cleansing process: first, salt-water and sound frequency clearing to release mining residues; second, overnight full-moon absorption; and third, hands-on Usui Reiki Master attunement by Dr. Niyati Rana programmed to your aura and intention."
  },
  {
    q: "Are these 100% natural certified minerals?",
    a: "Yes. We source exclusively certified Grade-A natural gemstones from ethically operated mines in Brazil, Madagascar, Uruguay, and the Himalayas. We never use dyed glass, synthetic resin composites, or heated imitators."
  },
  {
    q: "How do I care for and recharge my crystal items at home?",
    a: "We recommend resting your crystal jewelry on a natural Selenite charging slab or placing it under the full moon once a month. You will receive a detailed cleansing guide with your crystal."
  },
  {
    q: "How can I know more or choose the right crystal for my needs?",
    a: "Simply click the 'Know More on WhatsApp' button on any crystal item to connect directly with Dr. Niyati Rana on WhatsApp (+91 93163 56317). She will guide you personally on suitability, birth chart alignment, and custom Reiki attunement."
  }
];

export default function CrystalProductsPage() {
  const [crystals, setCrystals] = useState<DynamicCrystalProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [filters, setFilters] = useState<DynamicFilterState>(initialFilters);
  const [viewMode, setViewMode] = useState<"card" | "list">("card");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const loadCrystals = useCallback(async () => {
    setIsLoading(true);
    setFetchError(null);
    try {
      const res = await fetch("/api/crystals", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Could not load crystal items");
      }
      setCrystals(data.items || []);
    } catch (err) {
      console.error(err);
      setFetchError(
        err instanceof Error && err.message
          ? err.message
          : "Unable to load live crystal catalog right now. Please try refreshing."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function initLoad() {
      try {
        const res = await fetch("/api/crystals", { cache: "no-store" });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.error || "Could not load crystal items");
        }
        if (active) {
          setCrystals(data.items || []);
        }
      } catch (err) {
        console.error(err);
        if (active) {
          setFetchError(
            err instanceof Error && err.message
              ? err.message
              : "Unable to load live crystal catalog right now. Please try refreshing."
          );
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }
    initLoad();
    return () => {
      active = false;
    };
  }, []);

  const handleFilterChange = (newFilters: Partial<DynamicFilterState>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const handleResetFilters = () => {
    setFilters(initialFilters);
  };

  // Derive Categories dynamically from active Google Sheet items
  const dynamicCategories = useMemo(() => {
    const map = new Map<string, { id: string; name: string; count: number }>();
    crystals.forEach((item) => {
      const existing = map.get(item.category);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(item.category, {
          id: item.category,
          name: item.categoryName,
          count: 1,
        });
      }
    });
    return Array.from(map.values());
  }, [crystals]);

  // Derive Healing Intentions / Crystal Types dynamically from active Google Sheet items
  const dynamicIntentions = useMemo(() => {
    const set = new Set<string>();
    crystals.forEach((item) => {
      item.intention.forEach((intn) => {
        if (intn) set.add(intn);
      });
    });
    return Array.from(set);
  }, [crystals]);

  // Filter Logic (Categories & Healing Intention only)
  const filteredProducts = useMemo(() => {
    return crystals.filter((product) => {
      if (filters.category !== "all" && product.category !== filters.category) {
        return false;
      }

      if (filters.intention !== "all" && !(product.intention as string[]).includes(filters.intention)) {
        return false;
      }

      return true;
    });
  }, [crystals, filters.category, filters.intention]);

  return (
    <div className="pb-24 text-left bg-cream-white min-h-screen">
      {/* 1. FEATURED CRYSTAL HERO CAROUSEL */}
      <CrystalHeroCarousel />

      <div className="pt-14 md:pt-16 space-y-20">

      {/* QUICK CATEGORY CARDS (when multiple categories exist) */}
      {dynamicCategories.length > 1 && (
        <section className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {dynamicCategories.map((cat) => {
              const isSelected = filters.category === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleFilterChange({ category: isSelected ? "all" : cat.id })}
                  className={`p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? "bg-forest-green text-cream-white border-forest-green shadow-premium-medium scale-[1.02]"
                      : "bg-white text-deep-charcoal border-light-gray/40 shadow-premium-soft hover:border-forest-green/40 hover:-translate-y-0.5"
                  }`}
                >
                  <div>
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2.5 ${
                      isSelected ? "bg-white/20 text-white" : "bg-forest-green/10 text-forest-green"
                    }`}>
                      <Sparkles size={16} />
                    </div>
                    <h3 className="font-heading text-xs font-bold leading-snug">{cat.name}</h3>
                  </div>
                  <span className={`text-[10px] font-medium mt-3 block ${isSelected ? "text-warm-gold" : "text-medium-gray"}`}>
                    {cat.count} crystal {cat.count === 1 ? "item" : "items"}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* MAIN CATALOG SECTION: FILTER + CARDS/LIST VIEW */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 space-y-8" id="catalog">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-light-gray/30 pb-4">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-forest-green uppercase block">
              Curated Energy Collection
            </span>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-deep-charcoal mt-1">
              Explore Holistic Minerals &amp; Bracelets
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 justify-between md:justify-end">
            <p className="text-xs text-medium-gray">
              Showing <strong className="text-deep-charcoal">{filteredProducts.length}</strong> crystal {filteredProducts.length === 1 ? "item" : "items"}
            </p>

            {/* Cards / List View Toggle */}
            <div
              className="inline-flex items-center bg-white border border-light-gray/60 rounded-full p-1 shadow-premium-soft"
              role="group"
              aria-label="Toggle crystal view mode"
            >
              <button
                type="button"
                onClick={() => setViewMode("card")}
                className={`inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  viewMode === "card"
                    ? "bg-forest-green text-cream-white shadow-premium-soft"
                    : "text-medium-gray hover:text-deep-charcoal"
                }`}
              >
                <LayoutGrid size={14} />
                <span>Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  viewMode === "list"
                    ? "bg-forest-green text-cream-white shadow-premium-soft"
                    : "text-medium-gray hover:text-deep-charcoal"
                }`}
              >
                <List size={14} />
                <span>List</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filter Controls (Categories & Healing Intention only) */}
        <ProductFilter
          filters={filters}
          categories={dynamicCategories}
          intentions={dynamicIntentions}
          onFilterChange={handleFilterChange}
          onResetFilters={handleResetFilters}
          totalCount={crystals.length}
        />

        {/* Loading / Error / Crystals Grid or List */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bg-white rounded-3xl overflow-hidden border border-light-gray/40 shadow-premium-soft animate-pulse"
              >
                <div className="aspect-[4/3] bg-light-gray/30" />
                <div className="p-5 space-y-3">
                  <div className="h-3 w-24 bg-light-gray/40 rounded-full" />
                  <div className="h-5 w-3/4 bg-light-gray/40 rounded-full" />
                  <div className="h-12 w-full bg-light-gray/30 rounded-xl" />
                  <div className="h-10 w-full bg-light-gray/40 rounded-full mt-2" />
                </div>
              </div>
            ))}
          </div>
        ) : fetchError ? (
          <div className="bg-white rounded-3xl p-10 border border-light-gray/40 shadow-premium-soft text-center space-y-4">
            <p className="text-sm text-deep-charcoal font-medium">{fetchError}</p>
            <button
              onClick={loadCrystals}
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-forest-green text-cream-white text-xs font-semibold hover:bg-forest-green/95 cursor-pointer"
            >
              <RefreshCw size={13} />
              <span>Try Again</span>
            </button>
          </div>
        ) : (
          <ProductGrid
            products={filteredProducts}
            viewMode={viewMode}
            onResetFilters={handleResetFilters}
          />
        )}
      </section>

      {/* MOON PHASE & LUNAR CLEANSING RITUAL */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8">
        <MoonPhaseRitual />
      </section>

      {/* ENERGIZATION & PURIFICATION RITUAL */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-light-gray/40 shadow-premium-soft space-y-10">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-[10px] font-bold text-forest-green uppercase tracking-widest block">
              Sacred Energy Integrity
            </span>
            <h2 className="font-heading text-3xl font-bold text-deep-charcoal">
              The 4-Step Attunement Process
            </h2>
            <div className="gold-divider w-20 mx-auto" />
            <p className="text-xs text-medium-gray">
              Every mineral in our centre undergoes complete vibrational calibration before reaching you.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-off-white rounded-2xl p-6 border border-light-gray/30 space-y-3">
              <div className="w-10 h-10 rounded-full bg-forest-green/10 text-forest-green flex items-center justify-center font-bold text-sm">
                01
              </div>
              <h3 className="font-heading text-sm font-bold text-deep-charcoal">Salt-Water Purification</h3>
              <p className="text-xs text-medium-gray leading-relaxed">
                Raw crystals and beads are cleansed to discharge environmental and transit grid static.
              </p>
            </div>

            <div className="bg-off-white rounded-2xl p-6 border border-light-gray/30 space-y-3">
              <div className="w-10 h-10 rounded-full bg-forest-green/10 text-forest-green flex items-center justify-center font-bold text-sm">
                02
              </div>
              <h3 className="font-heading text-sm font-bold text-deep-charcoal">Full Moon Recharging</h3>
              <p className="text-xs text-medium-gray leading-relaxed">
                Exposed to natural overnight lunar rays on Selenite beds to restore primary crystalline frequency.
              </p>
            </div>

            <div className="bg-off-white rounded-2xl p-6 border border-light-gray/30 space-y-3">
              <div className="w-10 h-10 rounded-full bg-forest-green/10 text-forest-green flex items-center justify-center font-bold text-sm">
                03
              </div>
              <h3 className="font-heading text-sm font-bold text-deep-charcoal">Reiki &amp; Lama Fera Activation</h3>
              <p className="text-xs text-medium-gray leading-relaxed">
                Dr. Niyati Rana programs the stone matrix with sacred master symbols aligned to specific life intentions.
              </p>
            </div>

            <div className="bg-off-white rounded-2xl p-6 border border-light-gray/30 space-y-3">
              <div className="w-10 h-10 rounded-full bg-forest-green/10 text-forest-green flex items-center justify-center font-bold text-sm">
                04
              </div>
              <h3 className="font-heading text-sm font-bold text-deep-charcoal">Sacred Velvet Packaging</h3>
              <p className="text-xs text-medium-gray leading-relaxed">
                Carefully sealed in protective pouches alongside your personalized care and affirmation guide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ACCORDION FAQ SECTION (Matches Home & About Pages) */}
      <section className="max-w-4xl mx-auto px-6 lg:px-8 py-10 space-y-12">
        <ScrollReveal direction="up" className="text-center space-y-4">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-deep-charcoal">
            Frequently Asked Questions
          </h2>
          <div className="gold-divider w-24 mx-auto" />
        </ScrollReveal>

        <div className="space-y-4">
          {crystalFaqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <ScrollReveal
                key={idx}
                direction="up"
                delay={idx * 0.05}
                className="bg-white border border-light-gray/40 rounded-2xl overflow-hidden shadow-premium-soft"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex items-center justify-between w-full p-6 text-left font-medium text-xs md:text-sm text-deep-charcoal hover:text-forest-green transition-colors duration-200 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={16}
                    className={`text-medium-gray shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-forest-green" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="border-t border-light-gray/20 overflow-hidden"
                    >
                      <p className="p-6 text-xs text-medium-gray leading-relaxed bg-off-white/40">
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

      </div>
    </div>
  );
}
