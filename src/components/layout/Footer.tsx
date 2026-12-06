"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MessageSquare, Phone, Mail, MapPin, Award, Clock } from "lucide-react";
import { FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-forest-deep text-ivory border-t border-warm-gold/25 pt-16 pb-10 overflow-hidden">
      {/* Subtle Paper Grain & Warm Ambient Accent */}
      <div aria-hidden="true" className="absolute inset-0 paper-grain opacity-40 pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 w-96 h-96 rounded-full bg-forest-green/25 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="relative w-12 h-12 flex-shrink-0">
                <Image
                  src="/images/jaimini_logo.png?v=2"
                  alt="Jaimini Homeocare Logo"
                  fill
                  sizes="48px"
                  unoptimized
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-xl font-bold text-ivory tracking-wide block">
                  Jaimini Homeocare
                </span>
                <span className="text-[9px] font-accent uppercase tracking-[0.22em] text-warm-gold block">
                  &amp; Healing Centre
                </span>
              </div>
            </div>
            <p className="text-xs text-ivory/75 leading-relaxed max-w-sm">
              Dr. Niyati Rana provides thoughtful holistic healing for mind, body, and energetic wellbeing—integrating classical homeopathy and gentle energy therapies.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-3 pt-2">
              <a
                href="https://www.instagram.com/jaimini_healing_centre?igsh=MWhqMjVhZDhmNGRzcQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-ivory/10 border border-warm-gold/20 flex items-center justify-center text-ivory hover:bg-warm-gold hover:text-forest-deep transition-all duration-300 hover:scale-105"
                aria-label="Instagram"
              >
                <FaInstagram size={15} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-ivory/10 border border-warm-gold/20 flex items-center justify-center text-ivory hover:bg-warm-gold hover:text-forest-deep transition-all duration-300 hover:scale-105"
                aria-label="Facebook"
              >
                <FaFacebook size={15} />
              </a>
              <a
                href="https://wa.me/919316356317?text=Hi%20Dr.%20Niyati,%20I%20would%20like%20to%20book%20a%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-ivory/10 border border-warm-gold/20 flex items-center justify-center text-ivory hover:bg-[#25D366] hover:text-white hover:border-[#25D366] transition-all duration-300 hover:scale-105"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={15} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-semibold text-warm-gold border-b border-ivory/15 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-xs text-ivory/75">
              <li>
                <Link href="/" className="hover:text-warm-gold transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-warm-gold transition-colors duration-200">
                  About Dr. Niyati Rana
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-warm-gold transition-colors duration-200">
                  Our Healing Services
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-warm-gold transition-colors duration-200">
                  Photo &amp; Video Gallery
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-warm-gold transition-colors duration-200">
                  Healing Blog &amp; Articles
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-warm-gold transition-colors duration-200">
                  Contact &amp; Booking
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Hours & Support */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-semibold text-warm-gold border-b border-ivory/15 pb-2">
              Service Hours
            </h3>
            <ul className="space-y-3 text-xs text-ivory/75">
              <li className="flex items-start space-x-2.5">
                <Clock size={16} className="text-warm-gold/85 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-ivory block">Monday - Friday</span>
                  <span>10:00 AM - 7:00 PM</span>
                </div>
              </li>
              <li className="flex items-start space-x-2.5">
                <Clock size={16} className="text-warm-gold/85 mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-ivory block">Saturday</span>
                  <span>10:00 AM - 6:00 PM</span>
                </div>
              </li>
              <li className="flex items-start space-x-2.5">
                <Award size={16} className="text-warm-gold mt-0.5 shrink-0" />
                <div>
                  <span className="font-medium text-ivory block">Sunday</span>
                  <span className="text-champagne/90">By Prior Appointment</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Location */}
          <div className="space-y-4">
            <h3 className="font-heading text-lg font-semibold text-warm-gold border-b border-ivory/15 pb-2">
              Location &amp; Contact
            </h3>
            <ul className="space-y-3.5 text-xs text-ivory/75">
              <li className="flex items-start space-x-2.5">
                <a
                  href="https://www.google.com/maps/place/Jaimini+Homeocare+%26+Healing+Centre/@23.008198,72.617178,200m/data=!3m1!1e3!4m6!3m5!1s0x395e870ba3a6310f:0x1c562d98662c5ec5!8m2!3d23.0082689!4d72.617337!16s%2Fg%2F11njnjh0wj?hl=en&entry=ttu&g_ep=EgoyMDI2MTEwMi4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-warm-gold/85 mt-0.5 shrink-0 hover:text-warm-gold transition-colors"
                  aria-label="View on Google Maps"
                >
                  <MapPin size={16} />
                </a>
                <div className="space-y-1">
                  <a
                    href="https://www.google.com/maps/place/Jaimini+Homeocare+%26+Healing+Centre/@23.008198,72.617178,200m/data=!3m1!1e3!4m6!3m5!1s0x395e870ba3a6310f:0x1c562d98662c5ec5!8m2!3d23.0082689!4d72.617337!16s%2Fg%2F11njnjh0wj?hl=en&entry=ttu&g_ep=EgoyMDI2MTEwMi4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-warm-gold transition-colors block leading-relaxed"
                  >
                    C-108 Saujanya Apartment, Nr. Anupam Cinema, Khokhra road, Ahmedabad - 380021
                  </a>
                </div>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone size={16} className="text-warm-gold/85 shrink-0" />
                <a href="tel:+919316356317" className="hover:text-warm-gold transition-colors">
                  +91 93163 56317
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <MessageSquare size={16} className="text-warm-gold/85 shrink-0" />
                <a
                  href="https://wa.me/919316356317"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-warm-gold transition-colors font-medium text-ivory"
                >
                  WhatsApp Consultation
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail size={16} className="text-warm-gold/85 shrink-0" />
                <a href="mailto:nrrana2002@gmail.com" className="hover:text-warm-gold transition-colors">
                  nrrana2002@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Golden hairline accent */}
        <div className="gold-divider my-8 opacity-75" />

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-ivory/65 space-y-4 sm:space-y-0">
          <p>&copy; {currentYear} Jaimini Homeocare &amp; Healing Centre. All rights reserved.</p>
          <div className="flex space-x-4 items-center">
            <button
              onClick={() => {
                sessionStorage.removeItem("jaimini_intro_played");
                window.dispatchEvent(new CustomEvent("replay-jaimini-intro"));
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="hover:text-warm-gold transition-colors cursor-pointer focus:outline-none text-xs"
            >
              Replay Intro
            </button>
            <span className="text-ivory/25 text-[10px]">|</span>
            <Link href="/contact" className="hover:text-warm-gold transition-colors">
              Privacy Policy
            </Link>
            <span className="text-ivory/25 text-[10px]">|</span>
            <Link href="/contact" className="hover:text-warm-gold transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
