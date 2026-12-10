import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_NUMBER } from "../config";

// Floating "chat with us" button, sits above the mobile bottom nav
const FloatingWhatsApp = () => (
  <a
    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      "Hello MGI Flavour Crafters, I have a question about your products."
    )}`}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp"
    className="fixed bottom-20 md:bottom-6 right-4 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-green-500 text-white shadow-xl hover:bg-green-600 hover:scale-105 transition"
  >
    <FaWhatsapp className="w-8 h-8" />
  </a>
);

export default FloatingWhatsApp;
