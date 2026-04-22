
'use client';

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-4"
        >
          EnterpriseOneX — Smart ERP for Growing Businesses
        </motion.h1>

        <p className="max-w-2xl mx-auto mb-6">
          Manage sales, finance, projects, support, and operations in one powerful cloud platform.
        </p>

        <div className="flex justify-center gap-4">
          <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold">
            Start Free Trial
          </button>
          <button className="border border-white px-6 py-3 rounded-lg">
            Request Demo
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-10">
          Why EnterpriseOneX?
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            "All‑in‑One Platform",
            "Cloud & Mobile Ready",
            "Affordable for SMEs",
          ].map((item) => (
            <div
              key={item}
              className="bg-white p-6 rounded-xl shadow text-center"
            >
              <CheckCircle className="mx-auto mb-3 text-blue-600" />
              <p className="font-medium">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-10 text-center">
        © {new Date().getFullYear()} EnterpriseOneX. All rights reserved.
      </footer>

    </div>
  );
}