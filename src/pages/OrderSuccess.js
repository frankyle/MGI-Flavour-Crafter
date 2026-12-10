import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PAYMENT_NUMBER, PAYMENT_NAME, PAYMENT_METHODS, WHATSAPP_NUMBER } from "../config";
import { formatTsh } from "../utils/whatsapp";

const readOrder = (state) => {
  if (state?.order) return state.order;
  try {
    return JSON.parse(sessionStorage.getItem("lastOrder"));
  } catch {
    return null;
  }
};

const OrderSuccess = () => {
  const { state } = useLocation();
  const order = readOrder(state);

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 text-center">
        <div>
          <h1 className="text-2xl font-serif font-bold mb-4">No recent order found</h1>
          <Link to="/products" className="text-orange-700 underline">Browse products</Link>
        </div>
      </div>
    );
  }

  const resendUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello, this is about my order ${order.orderId}.`
  )}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-amber-100 py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl mx-auto bg-white rounded-3xl shadow-xl p-8 text-center"
      >
        <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto" />
        <h1 className="text-3xl font-serif font-bold text-stone-900 mt-4">Order ready to send!</h1>
        <p className="text-stone-600 mt-2">
          Order <b>{order.orderId}</b> — {formatTsh(order.total)}
        </p>

        <div className="mt-6 text-left bg-amber-50 border border-amber-200 rounded-2xl p-5 text-sm text-stone-700 space-y-2">
          <p className="font-semibold text-amber-900">Next steps</p>
          <p>1. Make sure you tapped <b>Send</b> in WhatsApp.</p>
          <p>
            2. Pay <b>{formatTsh(order.total)}</b> via {PAYMENT_METHODS} to{" "}
            <b>{PAYMENT_NUMBER}</b> ({PAYMENT_NAME}).
          </p>
          <p>3. Send the payment receipt in the same WhatsApp chat.</p>
          <p>4. We will confirm your order on WhatsApp.</p>
        </div>

        <a
          href={resendUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition"
        >
          <FaWhatsapp className="w-5 h-5" /> Open WhatsApp chat
        </a>
        <Link to="/products" className="block mt-4 text-orange-700 hover:underline">
          Continue shopping
        </Link>
      </motion.div>
    </div>
  );
};

export default OrderSuccess;
