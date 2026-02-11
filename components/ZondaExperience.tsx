"use client";

import { MotionValue, useMotionValueEvent, motion, AnimatePresence, Variants } from "framer-motion";
import { useState } from "react";
import { carData } from "@/data/carData";

interface ZondaExperienceProps {
    scrollYProgress: MotionValue<number>;
}

type Phase = "HERO" | "DESIGN" | "ENGINE";

export default function ZondaExperience({ scrollYProgress }: ZondaExperienceProps) {
    const [phase, setPhase] = useState<Phase>("HERO");

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (latest < 0.33) {
            setPhase("HERO");
        } else if (latest < 0.66) {
            setPhase("DESIGN");
        } else {
            setPhase("ENGINE");
        }
    });

    const variants: Variants = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
        exit: { opacity: 0, y: -20, transition: { duration: 0.4, ease: "easeIn" } },
    };

    return (
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-center px-12 md:px-24 h-screen w-full">
            <AnimatePresence mode="wait">

                {/* HERO PHASE */}
                {phase === "HERO" && (
                    <motion.div
                        key="hero"
                        variants={variants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        className="flex flex-col items-start gap-4"
                    >
                        <h1 className="font-orbitron text-6xl md:text-8xl font-bold uppercase tracking-tighter text-white drop-shadow-2xl">
                            {carData.hero.title}
                        </h1>
                        <div className="h-0.5 w-24 bg-pagani-gold" />
                        <p className="font-rajdhani text-2xl font-light tracking-wide text-gray-300">
                            {carData.hero.price}
                        </p>
                    </motion.div>
                )}

                {/* DESIGN PHASE */}
                {phase === "DESIGN" && (
                    <motion.div
                        key="design"
                        variants={variants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        className="flex flex-col items-start max-w-2xl gap-6 bg-black/40 backdrop-blur-sm p-8 border-l-2 border-pagani-gold"
                    >
                        <h2 className="font-orbitron text-5xl font-bold text-pagani-gold uppercase">
                            {carData.design.title}
                        </h2>
                        <p className="font-rajdhani text-xl leading-relaxed text-gray-200">
                            {carData.design.text}
                        </p>
                    </motion.div>
                )}

                {/* ENGINE PHASE */}
                {phase === "ENGINE" && (
                    <motion.div
                        key="engine"
                        variants={variants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        className="self-end text-right flex flex-col items-end gap-6 bg-black/60 backdrop-blur-md p-8 rounded-sm border-r-2 border-pagani-gold"
                    >
                        <h2 className="font-orbitron text-5xl font-bold text-pagani-gold uppercase">
                            {carData.engine.title}
                        </h2>
                        <div className="flex flex-col gap-2">
                            <div className="flex flex-col">
                                <span className="text-sm font-rajdhani text-gray-400 uppercase tracking-widest">Type</span>
                                <span className="text-2xl font-orbitron text-white">{carData.engine.specs.engine}</span>
                            </div>
                            <div className="flex flex-col mt-4">
                                <span className="text-sm font-rajdhani text-gray-400 uppercase tracking-widest">Power</span>
                                <span className="text-4xl font-orbitron text-bright-gold">{carData.engine.specs.power}</span>
                            </div>
                        </div>
                    </motion.div>
                )}

            </AnimatePresence>

            {/* Persistent Progress Indicator */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
                <span className="text-xs font-rajdhani text-pagani-gold uppercase tracking-[0.2em] animate-pulse">
                    Scroll to Explore
                </span>
                <div className="h-16 w-px bg-gradient-to-b from-pagani-gold to-transparent" />
            </div>

        </div>
    );
}
