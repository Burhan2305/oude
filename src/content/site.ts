/**
 * Fictional demo details. To receive WhatsApp enquiries, set NEXT_PUBLIC_WHATSAPP_NUMBER
 * (digits only, with country code, e.g. 92XXXXXXXXXX) before building.
 */
const configured = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

export const site = {
  name: "OUDÉ",
  line: "Fragrance is an expression of identity.",
  email: "concierge@oude.example",
  phone: "+92 42 0000 0000",
  address: "Demo salon, Gulberg III, Lahore",
  whatsapp: configured,
  whatsappShown: configured ? `+${configured}` : "+92 300 0000000 (fictional)",
};

/** Without a configured number WhatsApp opens with the message ready and lets the sender choose a chat. */
export const waLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const FREE_SHIPPING_FROM = 15000;
export const SHIPPING_FEE = 350;
export const cities = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Quetta", "Sialkot", "Other"];
