"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

interface StatCounterProps {
  value: string;
  label: string;
  suffix?: string;
  index: number;
}

export default function StatCounter({
  value,
  label,
  suffix = "",
  index,
}: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    if (!isInView) return;

    // Si el valor no es numérico (ej: "24/7"), lo mostramos directo
    if (isNaN(Number(value))) {
      setDisplayValue(value);
      return;
    }

    const controls = animate(0, Number(value), {
      duration: 2,
      delay: index * 0.15,
      ease: "easeOut",
      onUpdate: (latest) => {
        // Si tiene decimal, mostrar 1 decimal. Si es entero, sin decimales
        const hasDecimal = value.includes(".");
        setDisplayValue(
          hasDecimal ? latest.toFixed(1) : Math.floor(latest).toString()
        );
      },
    });

    return () => controls.stop();
  }, [isInView, value, index]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex flex-col items-center text-center"
    >
      <div className="flex items-center justify-between py-2">
        <div className="flex items-baseline gap-1">
          <span className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {displayValue}
          </span>
          {suffix && (
            <span className="text-3xl font-bold text-[#00ffcc] sm:text-4xl">
              {suffix}
            </span>
          )}
        </div>
        <div className="mt-3 h-px w-12 bg-[#00ffcc]/30" />
      </div>
      <p className="mt-3 text-sm font-medium uppercase tracking-wider text-slate-400">
        {label}
      </p>
    </motion.div>
  );
}