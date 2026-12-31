"use client";
import { motion } from "framer-motion";
import PropertyCard from "@/components/PropertyCard";

export default function Featured({ items }) {
  return (
    <section className="mx-auto max-w-6xl p-4 pt-16">
      <h2 className="mb-8 text-4xl">Featured Properties</h2>
      {items.length === 0 && <p>No properties to show yet.</p>}
      <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <motion.div key={p._id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <PropertyCard property={p} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
