"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, MessageSquare, ArrowRight } from "lucide-react";
import { CrystalProduct } from "@/types/crystal-ecommerce";

interface ProductCardProps {
  product: CrystalProduct & { crystalType?: string; availability?: string };
  viewMode?: "card" | "list";
}

const WHATSAPP_NUMBER = "919316356317";
const FALLBACK_IMAGE = "/images/services/crystal_bracelets.png";

export function getCrystalWhatsAppUrl(product: CrystalProduct): string {
  const message = `Hi Dr. Niyati, I would like to know more about "${product.name}" (${product.categoryName}). Could you please share more details and guidance?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function isRemoteDriveImage(src: string): boolean {
  return (
    src.startsWith("https://lh3.googleusercontent.com") ||
    src.startsWith("https://drive.google.com")
  );
}

export default function ProductCard({ product, viewMode = "card" }: ProductCardProps) {
  const [imgSrc, setImgSrc] = useState(product.thumbnail || FALLBACK_IMAGE);
  const whatsappUrl = getCrystalWhatsAppUrl(product);
  const badgeTag = product.crystalType || product.chakra[0];

  if (viewMode === "list") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="group bg-white rounded-3xl overflow-hidden border border-light-gray/40 shadow-premium-soft hover:shadow-premium-medium transition-all flex flex-col md:flex-row"
      >
        {/* Left Image */}
        <Link
          href={`/services/crystal-products/${product.slug}`}
          className="relative w-full md:w-72 lg:w-80 aspect-[4/3] md:aspect-auto md:min-h-[220px] shrink-0 overflow-hidden bg-off-white block"
        >
          <Image
            src={imgSrc}
            alt={product.name}
            fill
            unoptimized={isRemoteDriveImage(imgSrc)}
            onError={() => setImgSrc(FALLBACK_IMAGE)}
            sizes="(max-width: 768px) 100vw, 320px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {product.reikiAttuned && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-warm-gold/95 text-deep-charcoal text-[10px] font-bold tracking-wider uppercase flex items-center space-x-1 shadow-premium-soft">
              <Sparkles size={10} className="text-white" />
              <span>Reiki Attuned</span>
            </span>
          )}
        </Link>

        {/* Right Details */}
        <div className="p-6 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            {/* Category, Crystal Type & Availability */}
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              <span className="text-forest-green font-bold tracking-wider uppercase text-[10px]">
                {product.categoryName}
              </span>
              {badgeTag && (
                <span className="bg-forest-green/8 text-forest-green px-2.5 py-0.5 rounded-full text-[10px] font-semibold">
                  {badgeTag}
                </span>
              )}
              {product.availability && (
                <span className="ml-auto text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-off-white text-forest-green border border-forest-green/20">
                  {product.availability}
                </span>
              )}
            </div>

            {/* Title */}
            <Link
              href={`/services/crystal-products/${product.slug}`}
              className="block group-hover:text-forest-green transition-colors"
            >
              <h3 className="font-heading text-lg md:text-xl font-bold text-deep-charcoal leading-snug">
                {product.name}
              </h3>
            </Link>

            {/* Full Description */}
            <p className="text-xs md:text-sm text-medium-gray leading-relaxed">
              {product.description}
            </p>

            {/* Intention / Type Pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {product.intention.map((intn) => (
                <span
                  key={intn}
                  className="bg-off-white border border-light-gray/50 text-deep-charcoal px-2.5 py-1 rounded-full text-[10px] font-medium"
                >
                  {intn}
                </span>
              ))}
              {product.beadSize && (
                <span className="bg-off-white border border-light-gray/50 text-medium-gray px-2.5 py-1 rounded-full text-[10px]">
                  Bead Size: {product.beadSize}
                </span>
              )}
            </div>
          </div>

          {/* Actions Row */}
          <div className="pt-4 border-t border-light-gray/25 flex flex-wrap items-center justify-between gap-3">
            <Link
              href={`/services/crystal-products/${product.slug}`}
              className="inline-flex items-center space-x-1.5 text-xs font-semibold text-forest-green hover:text-warm-gold transition-colors"
            >
              <span>View Full Benefits &amp; Care</span>
              <ArrowRight size={13} />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold tracking-wide shadow-premium-soft hover:shadow-premium-medium transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <MessageSquare size={14} />
              <span>Know More on WhatsApp</span>
            </a>
          </div>
        </div>
      </motion.div>
    );
  }

  // Default Card View
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group relative bg-white rounded-3xl overflow-hidden border border-light-gray/40 shadow-premium-soft hover:shadow-premium-medium flex flex-col justify-between transition-all"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-off-white">
        <Link href={`/services/crystal-products/${product.slug}`} className="block w-full h-full relative">
          <Image
            src={imgSrc}
            alt={product.name}
            fill
            unoptimized={isRemoteDriveImage(imgSrc)}
            onError={() => setImgSrc(FALLBACK_IMAGE)}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col space-y-1.5 z-10 pointer-events-none">
          {product.reikiAttuned && (
            <span className="px-2.5 py-1 rounded-full bg-warm-gold/95 text-deep-charcoal text-[10px] font-bold tracking-wider uppercase flex items-center space-x-1 shadow-premium-soft">
              <Sparkles size={10} className="text-white" />
              <span>Reiki Attuned</span>
            </span>
          )}
        </div>
      </div>

      {/* Content Info */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          {/* Category & Crystal Type */}
          <div className="flex items-center justify-between text-[11px] text-medium-gray gap-2">
            <span className="text-forest-green font-semibold tracking-wide uppercase text-[10px]">
              {product.categoryName}
            </span>
            {badgeTag && (
              <span className="bg-forest-green/8 text-forest-green px-2 py-0.5 rounded-md text-[10px] font-medium shrink-0">
                {badgeTag}
              </span>
            )}
          </div>

          {/* Title */}
          <Link
            href={`/services/crystal-products/${product.slug}`}
            className="block group-hover:text-forest-green transition-colors"
          >
            <h3 className="font-heading text-base font-bold text-deep-charcoal line-clamp-1 leading-snug">
              {product.name}
            </h3>
          </Link>

          {/* Description */}
          <p className="text-xs text-medium-gray leading-relaxed">
            {product.shortDesc}
          </p>

          {/* Intentions */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {product.intention.slice(0, 2).map((intn) => (
              <span
                key={intn}
                className="bg-off-white border border-light-gray/50 text-deep-charcoal px-2.5 py-0.5 rounded-full text-[10px] font-medium"
              >
                {intn}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="pt-3 border-t border-light-gray/25 space-y-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xs tracking-wide shadow-premium-soft hover:shadow-premium-medium flex items-center justify-center space-x-2 transition-all cursor-pointer"
          >
            <MessageSquare size={14} />
            <span>Know More on WhatsApp</span>
          </a>

          <Link
            href={`/services/crystal-products/${product.slug}`}
            className="w-full py-1.5 inline-flex items-center justify-center space-x-1 text-[11px] font-semibold text-forest-green hover:text-warm-gold transition-colors"
          >
            <span>View Crystal Details</span>
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
