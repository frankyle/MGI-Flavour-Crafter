import React from "react";
import Footer from "../components/Footer";
import ProductsSection from "../components/ProductsSection";
import { categories } from "../data/products";

const Products = () => (
  <div className="min-h-screen bg-stone-50">
    <ProductsSection categories={categories} />
    <Footer />
  </div>
);

export default Products;
