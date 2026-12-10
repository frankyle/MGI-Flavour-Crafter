import React from "react";
import Hero from "../components/Hero";
import ProductsSection from "../components/ProductsSection";
import Benefits from "../components/Benefits";
import HowToOrder from "../components/HowToOrder";
import Footer from "../components/Footer";
import { categories } from "../data/products";

const Index = () => (
  <div className="min-h-screen bg-stone-50">
    <Hero />
    <ProductsSection categories={categories} />
    <HowToOrder />
    <Benefits />
    <Footer />
  </div>
);

export default Index;
