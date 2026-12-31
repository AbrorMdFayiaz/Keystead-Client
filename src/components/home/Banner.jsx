"use client";
import { motion } from "framer-motion";

export default function Banner() {
  return (
    <section className="flex min-h-[560px] items-center bg-[#1b3450] bg-[linear-gradient(90deg,#08131bd9,#08131b33),url('/hero.jpg')] bg-cover bg-center text-white">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mx-auto w-full max-w-6xl p-4">
        <h1 className="text-5xl md:text-7xl">A better address<br />starts here</h1>
        <p className="mt-5 max-w-xl text-lg">Explore approved rentals and reserve your next home online.</p>
      </motion.div>
    </section>
  );
}
