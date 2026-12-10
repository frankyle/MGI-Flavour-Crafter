import React, { useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { useCart } from "../contexts/CartContext";

const ProductCard = ({ id, name, description_en, description_sw, price, image }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart({ id, name, price, image });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div className="group bg-white rounded-3xl shadow-sm hover:shadow-xl border border-stone-100 transition duration-300 overflow-hidden flex flex-col h-full">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-60 w-full object-cover group-hover:scale-105 transition duration-500"
        />
        <span className="absolute top-3 right-3 rounded-full bg-white/95 px-3 py-1 text-sm font-bold text-orange-700 shadow">
          {price.toLocaleString()} TZS
        </span>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-serif font-bold text-lg text-stone-900">{name}</h3>

        <p className="text-sm text-stone-700 mt-2">{description_en}</p>
        <p className="text-xs text-stone-500 italic mt-2 flex-grow">{description_sw}</p>

        <button
          onClick={handleAddToCart}
          className={`mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-white transition ${
            added ? "bg-green-600" : "bg-orange-600 hover:bg-orange-700"
          }`}
        >
          {added ? (
            <>
              <Check className="w-4 h-4" /> Added to cart
            </>
          ) : (
            <>
              <ShoppingCart className="w-4 h-4" /> Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
