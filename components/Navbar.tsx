"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import clsx from "clsx";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 transition-all duration-300",
                scrolled ? "bg-black/20 backdrop-blur-md border-b border-white/10" : "bg-transparent"
            )}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            {/* Logo */}
            <div className="flex items-center gap-2">
                <span className="font-orbitron text-2xl font-bold tracking-widest text-white">
                    MERCEDES-AMG
                </span>
                <span className="font-rajdhani text-pagani-gold tracking-wide text-lg">
          // W15
                </span>
            </div>

            {/* Inquire Button */}
            <button className="group relative px-6 py-2 overflow-hidden border border-white/20 hover:border-pagani-gold/50 transition-colors uppercase tracking-widest text-sm font-rajdhani font-semibold">
                <span className="relative z-10 group-hover:text-pagani-gold transition-colors duration-300">
                    Inquire Now
                </span>
                <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </button>
        </motion.nav>
    );
}
