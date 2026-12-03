"use client";

import React from "react";
import { RotateCcw } from "lucide-react";

export interface DynamicFilterState {
  category: string;
  intention: string;
}

interface ProductFilterProps {
  filters: DynamicFilterState;
  categories: { id: string; name: string }[];
  intentions: string[];
  onFilterChange: (newFilters: Partial<DynamicFilterState>) => void;
  onResetFilters: () => void;
  totalCount: number;
}

export default function ProductFilter({
  filters,
  categories,
  intentions,
  onFilterChange,
  onResetFilters,
  totalCount
}: ProductFilterProps) {
  const hasActiveFilters = filters.category !== "all" || filters.intention !== "all";

  return (
    <div className="bg-white rounded-3xl p-6 border border-light-gray/40 shadow-premium-soft space-y-5">
      {/* Category Pills */}
      <div className="space-y-2.5">
        <span className="text-[11px] font-semibold text-medium-gray uppercase tracking-wider block">
          Categories
        </span>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onFilterChange({ category: "all" })}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
              filters.category === "all"
                ? "bg-forest-green text-cream-white shadow-premium-soft"
                : "bg-off-white text-medium-gray hover:text-deep-charcoal hover:bg-light-gray/40"
            }`}
          >
            All Crystals ({totalCount})
          </button>
          {categories.map((cat) => {
            const isActive = filters.category === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onFilterChange({ category: cat.id })}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-forest-green text-cream-white shadow-premium-soft"
                    : "bg-off-white text-medium-gray hover:text-deep-charcoal hover:bg-light-gray/40"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Healing Intention / Crystal Type Filter */}
      <div className="space-y-2.5 pt-4 border-t border-light-gray/20">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-medium-gray uppercase tracking-wider block">
            Healing Intention
          </span>
          {hasActiveFilters && (
            <button
              onClick={onResetFilters}
              className="flex items-center space-x-1 text-[11px] font-medium text-medium-gray hover:text-forest-green transition-colors cursor-pointer"
            >
              <RotateCcw size={11} />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onFilterChange({ intention: "all" })}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
              filters.intention === "all"
                ? "bg-forest-green/15 text-forest-green border border-forest-green/30 font-semibold"
                : "bg-off-white text-medium-gray hover:text-deep-charcoal"
            }`}
          >
            All Intents
          </button>
          {intentions.map((intent) => {
            const isActive = filters.intention === intent;
            return (
              <button
                key={intent}
                onClick={() => onFilterChange({ intention: intent })}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-forest-green/15 text-forest-green border border-forest-green/40 font-semibold"
                    : "bg-off-white text-medium-gray hover:text-deep-charcoal"
                }`}
              >
                {intent}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
