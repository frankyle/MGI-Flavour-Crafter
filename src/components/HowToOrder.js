import React from "react";
import { ShoppingCart, CreditCard, PackageCheck } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const steps = [
  { icon: ShoppingCart, title: "Choose", text: "Add your products to the cart.", sw: "Chagua bidhaa zako." },
  { icon: FaWhatsapp, title: "Send on WhatsApp", text: "Your order is written for you — just tap send.", sw: "Tuma oda kupitia WhatsApp." },
  { icon: CreditCard, title: "Pay & send receipt", text: "Pay by mobile money, then send us the receipt.", sw: "Lipa, kisha tutumie risiti." },
  { icon: PackageCheck, title: "Order confirmed", text: "We confirm and prepare your order.", sw: "Tunathibitisha oda yako." },
];

const HowToOrder = () => (
  <section id="how-to-order" className="py-16 bg-gradient-to-b from-orange-50 to-amber-50">
    <div className="container mx-auto px-4">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900">How to Order</h2>
        <p className="text-stone-600 mt-3">Jinsi ya kuagiza — rahisi hatua 4</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s, i) => (
          <div key={i} className="relative bg-white rounded-2xl p-6 shadow-sm border border-orange-100 text-center">
            <span className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-orange-600 text-white text-sm font-bold flex items-center justify-center shadow">
              {i + 1}
            </span>
            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-orange-100 flex items-center justify-center">
              <s.icon className="w-7 h-7 text-orange-600" />
            </div>
            <h3 className="font-semibold text-stone-900">{s.title}</h3>
            <p className="text-sm text-stone-600 mt-1">{s.text}</p>
            <p className="text-xs text-stone-500 italic mt-1">{s.sw}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowToOrder;
