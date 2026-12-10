# WhatsApp setup for MGI Flavour Crafters

The website opens WhatsApp with the order already written. The customer taps **Send**.
The auto-reply and confirmation are set up in **WhatsApp Business** (free app), not in the website.

## 1. Use the WhatsApp Business app on 0764 998 891
Download "WhatsApp Business" and register the shop number.

## 2. Greeting message (auto-reply when a customer first writes)
Business tools → Greeting message → turn on → paste:

Karibu MGI Flavour Crafters! 🌿
Asante kwa oda yako. / Thank you for your order.
To confirm it, please pay the TOTAL shown in your order to:
💳 M-Pesa / Tigo Pesa / Airtel Money: 0764 998 891 (MGI Flavour Crafters)
Then send the payment receipt (screenshot or message) here.
We will confirm your order as soon as we receive it. 🙏

Recipients: "Everyone" (or "Everyone not in my address book").

## 3. Away message (outside working hours)
Business tools → Away message → set your hours → paste:

Asante kwa kuwasiliana! Tuko nje ya saa za kazi. Tutakujibu hivi karibuni.
Thanks for your message! We are currently closed and will reply soon.

## 4. Quick replies (type "/" in a chat to use them)
Shortcut /confirm:
✅ Order confirmed! We have received your payment. Your order is being prepared.
Asante kwa kununua MGI Flavour Crafters! 🌿

Shortcut /pay:
Please pay via M-Pesa / Tigo Pesa / Airtel Money: 0764 998 891 (MGI Flavour Crafters), then send the receipt here.

Shortcut /ready:
Your order is ready for pickup at our Kariakoo shop. / Oda yako iko tayari.

## 5. Before going live
- Edit src/config.js → PAYMENT_NUMBER / PAYMENT_NAME / PAYMENT_METHODS
- Prices: src/data/products.js (PRICE_MARKUP = 0.3 means +30%)
