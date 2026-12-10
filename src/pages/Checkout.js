import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Plus, Minus, Trash2 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import { useCart } from "../contexts/CartContext";
import { SHOP_LOCATION } from "../config";
import {
  buildOrderMessage,
  generateOrderId,
  openWhatsApp,
  formatTsh,
} from "../utils/whatsapp";

const Checkout = () => {
  const {
    cartItems,
    totalPrice,
    clearCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  const navigate = useNavigate();
  const orderPlaced = useRef(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    notes: "",
    deliveryMethod: "pickup", // 'pickup' or 'delivery'
  });
  const [error, setError] = useState("");

  // Empty cart -> back to cart (unless we just placed an order)
  useEffect(() => {
    if (cartItems.length === 0 && !orderPlaced.current) navigate("/cart");
  }, [cartItems.length, navigate]);

  const validate = () => {
    if (!formData.name.trim() || !formData.phone.trim()) {
      setError("Please enter your name and phone number.");
      return false;
    }
    if (formData.deliveryMethod === "delivery" && !formData.address.trim()) {
      setError("Please enter your delivery address.");
      return false;
    }
    setError("");
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const order = {
      orderId: generateOrderId(),
      customer: formData,
      items: cartItems.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
      total: totalPrice,
      createdAt: new Date().toISOString(),
    };

    // Open WhatsApp with the ready-written order message
    openWhatsApp(buildOrderMessage(order));

    // Remember the order for the confirmation page, then clear the cart
    try {
      sessionStorage.setItem("lastOrder", JSON.stringify(order));
    } catch (err) {
      console.error("Could not save order:", err);
    }
    orderPlaced.current = true;
    navigate("/order-success", { state: { order } });
    clearCart();
  };

  const set = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });
  const inputClass =
    "w-full p-3 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 outline-none bg-white";

  if (cartItems.length === 0) return null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-amber-100 py-10">
      <div className="container mx-auto px-4">
        <Link to="/cart" className="inline-flex items-center text-orange-700 hover:text-orange-900 mb-6">
          <ArrowLeft className="mr-2 h-5 w-5" /> Back to Cart
        </Link>

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-serif font-bold text-stone-900 mb-8"
        >
          Checkout
        </motion.h1>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl shadow-lg p-6 md:p-8"
          >
            <h2 className="text-2xl font-semibold mb-6 text-orange-800">Your Details</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block mb-2 font-medium">Full Name *</label>
                <input type="text" value={formData.name} onChange={set("name")} className={inputClass} placeholder="John Doe" required />
              </div>

              <div>
                <label className="block mb-2 font-medium">Phone Number *</label>
                <input type="tel" value={formData.phone} onChange={set("phone")} className={inputClass} placeholder="e.g. 0764 998 891" required />
              </div>

              <div>
                <label className="block mb-2 font-medium">How would you like to get your order?</label>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { v: "pickup", t: `Pick up at shop (${SHOP_LOCATION.split(",")[0]})` },
                    { v: "delivery", t: "Delivery (fee paid by you)" },
                  ].map((o) => (
                    <label
                      key={o.v}
                      className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer transition ${
                        formData.deliveryMethod === o.v
                          ? "border-orange-500 bg-orange-50"
                          : "border-stone-200 hover:border-orange-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value={o.v}
                        checked={formData.deliveryMethod === o.v}
                        onChange={() => setFormData({ ...formData, deliveryMethod: o.v })}
                      />
                      <span className="text-sm">{o.t}</span>
                    </label>
                  ))}
                </div>
              </div>

              {formData.deliveryMethod === "delivery" && (
                <div>
                  <label className="block mb-2 font-medium">Delivery Address *</label>
                  <textarea value={formData.address} onChange={set("address")} className={inputClass} rows="3" placeholder="Area, street, landmark…" />
                  <p className="text-xs text-stone-500 mt-1">
                    The delivery fee depends on your location and will be confirmed on WhatsApp.
                  </p>
                </div>
              )}

              <div>
                <label className="block mb-2 font-medium">Notes (optional)</label>
                <textarea value={formData.notes} onChange={set("notes")} className={inputClass} rows="2" placeholder="Any special instructions…" />
              </div>

              {error && <p className="text-center text-red-600 text-sm">⚠️ {error}</p>}

              <motion.button
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-semibold text-lg shadow-lg shadow-green-600/20 transition"
              >
                <FaWhatsapp className="w-6 h-6" /> Send Order on WhatsApp
              </motion.button>
              <p className="text-xs text-center text-stone-500">
                WhatsApp opens with your order already written. Tap <b>Send</b> to place it.
              </p>
            </form>
          </motion.div>

          {/* Right: summary */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl shadow-lg p-6 md:p-8 h-fit"
          >
            <h2 className="text-2xl font-semibold mb-6 text-orange-800">Order Summary</h2>

            <div className="space-y-4 mb-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center pb-4 border-b border-stone-100">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-xl" />
                    <div>
                      <p className="font-semibold text-stone-800 text-sm sm:text-base">{item.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <button type="button" onClick={() => decreaseQuantity(item.id)} className="p-1 rounded-full border border-stone-300 hover:bg-stone-100">
                          <Minus className="w-4 h-4 text-orange-700" />
                        </button>
                        <span className="font-medium w-6 text-center">{item.quantity}</span>
                        <button type="button" onClick={() => increaseQuantity(item.id)} className="p-1 rounded-full border border-stone-300 hover:bg-stone-100">
                          <Plus className="w-4 h-4 text-orange-700" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-stone-800">{formatTsh(item.price * item.quantity)}</p>
                    <button type="button" onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 text-sm mt-1 inline-flex items-center gap-1">
                      <Trash2 className="w-4 h-4" /> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between text-lg font-bold text-stone-800">
              <span>Total</span>
              <span className="text-orange-700">{formatTsh(totalPrice)}</span>
            </div>
            <p className="text-sm text-stone-500 mt-2">* Delivery fee (if any) is confirmed on WhatsApp.</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
