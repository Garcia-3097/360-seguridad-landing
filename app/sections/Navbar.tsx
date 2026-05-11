"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useScrollPosition } from "@/app/hooks/useScrollPosition";
import { NAV_LINKS } from "@/lib/constants";
import Button from "@/components/atoms/Button";

export default function Navbar() {
  const { isScrolled } = useScrollPosition();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#25275c]/90 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            
            {/* Logo */}
            <a 
              href="#" 
              className="relative flex shrink-0 items-center gap-3 py-2 transition-opacity hover:opacity-90"
            >
              <div className="relative h-10 w-10 sm:h-11 sm:w-11 overflow-hidden rounded-lg">
                <Image
                  src="/images/logo-360.png"
                  alt="360 Asesoría y Consultoría en Seguridad"
                  fill
                  sizes="(max-width: 768px) 40px, 44px"
                  className="object-cover"
                  priority
                />
              </div>
              
              <div className="hidden sm:flex flex-col">
                <span className="text-lg font-bold tracking-tight text-white leading-none">360</span>
                <span className="text-[10px] font-medium uppercase tracking-widest text-[#a48da3] leading-none mt-0.5">Seguridad</span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <nav className="flex items-center gap-8">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="relative text-sm font-medium text-[#a48da3] transition-colors hover:text-white group"
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#46a3b9] transition-all duration-300 group-hover:w-full" />
                  </a>
                ))}
              </nav>

              <Button 
                size="sm" 
                onClick={() => window.location.href = "#contacto"}
              >
                Contactar
              </Button>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={toggleMobileMenu}
              className="relative z-50 flex h-10 w-10 items-center justify-center rounded-lg text-[#a48da3] transition-colors hover:text-white hover:bg-white/5 md:hidden"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={closeMobileMenu}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-40 w-[280px] bg-[#25275c] border-l border-white/10 md:hidden"
            >
              <div className="flex flex-col pt-24 px-6 pb-8 h-full">
                <div className="mb-8 flex items-center gap-3">
                  <div className="relative h-10 w-10 overflow-hidden rounded-lg">
                    <Image
                      src="/images/logo-360.png"
                      alt="360 Seguridad"
                      fill
                      sizes="(max-width: 768px) 40px, 44px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-lg font-bold tracking-tight text-white leading-none">360</span>
                    <span className="text-[10px] font-medium uppercase tracking-widest text-[#a48da3] leading-none mt-0.5">Seguridad</span>
                  </div>
                </div>

                <nav className="flex flex-col gap-2">
                  {NAV_LINKS.map((link, index) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={closeMobileMenu}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + 0.2 }}
                      className="rounded-lg px-4 py-3 text-base font-medium text-[#a48da3] transition-colors hover:bg-white/5 hover:text-white"
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </nav>

                <div className="mt-auto pt-8">
                  <Button
                    className="w-full"
                    onClick={() => {
                      closeMobileMenu();
                      window.location.href = "#contacto";
                    }}
                  >
                    Contactar Ahora
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}