import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { Leaf, ShieldCheck, Sparkles } from "lucide-react";
import heroImage from "../assets/hero.jpg";
import logo from "../images/mgi-leaf-logo.png";

const Hero = () => (
  <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100">
    {/* soft decorative blobs */}
    <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-orange-200/40 blur-3xl" />
    <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-amber-300/30 blur-3xl" />

    <div className="relative container mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <img
          src={logo}
          alt="MGI logo"
          className="h-28 sm:h-32 w-auto mb-4"
        />
        <span className="inline-flex items-center gap-2 rounded-full bg-white/80 border border-orange-200 px-4 py-1.5 text-sm font-medium text-orange-800 shadow-sm">
          <Sparkles className="w-4 h-4" /> Made in Tanzania • Imetengenezwa Tanzania
        </span>

        <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-stone-900 leading-tight">
          Nature's Finest
          <span className="block text-orange-700">Powdered Pure</span>
        </h1>

        <p className="text-lg text-stone-700 mt-6 max-w-xl">
          Premium dehydrated spices, herbal powders and nutritious flours —
          carefully crafted to keep every bit of flavour and goodness.
        </p>
        <p className="text-base text-stone-500 mt-2 italic max-w-xl">
          Viungo, unga wa mimea na unga wa lishe vilivyo bora — vimetengenezwa
          kwa uangalifu kuhifadhi ladha na virutubisho.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full bg-orange-600 hover:bg-orange-700 text-white font-semibold px-8 py-3.5 shadow-lg shadow-orange-600/30 transition"
          >
            Shop Now
          </Link>
          <a
            href="#how-to-order"
            className="inline-flex items-center gap-2 rounded-full border-2 border-green-600 text-green-700 hover:bg-green-600 hover:text-white font-semibold px-6 py-3 transition"
          >
            <FaWhatsapp className="w-5 h-5" /> Order on WhatsApp
          </a>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-stone-700">
          <span className="inline-flex items-center gap-2">
            <Leaf className="w-5 h-5 text-green-600" /> 100% natural
          </span>
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-orange-600" /> No preservatives
          </span>
          <span className="inline-flex items-center gap-2">
            <FaWhatsapp className="w-5 h-5 text-green-600" /> Easy ordering
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.9 }}
        className="relative"
      >
        <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl bg-orange-300/40" />
        <img
          src={heroImage}
          alt="MGI Flavour Crafters spices"
          className="relative rounded-3xl shadow-2xl w-full object-cover aspect-[4/3]"
        />
      </motion.div>
    </div>
  </section>
);

export default Hero;
