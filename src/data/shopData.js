export const shopInfo = {
  name: "Prince Tailors",
  displayName: "PRINCE TAILORS",
  logoMark: "P",
  tagline: "Perfect Fit. Perfect You.",
  phone: "8837698631",
  displayPhone: "88376-98631",
  whatsapp: "918837698631",
  instagram: "https://www.instagram.com/princetailors_fazilka?igsi=NWJpbDJpODB3NnM3",
  instagramHandle: "@princetailors_fazilka",
  address: "Monga Street, Near Vishal Mega Mart, Fazilka",
  locationShort: "Fazilka, Punjab",
  mapsUrl: "",
  firstOrderOffer: "10% OFF",
};

export const whatsappMessages = {
  general:
    "Hello Prince Tailors, I would like to know more about your tailoring services and designs.",
  offer: "Hello Prince Tailors, I would like to claim the 10% off offer on my first order.",
  appointment: "Hello Prince Tailors, I would like to book an appointment for custom tailoring.",
};

export const createWhatsAppLink = (message = whatsappMessages.general) =>
  `https://wa.me/${shopInfo.whatsapp}?text=${encodeURIComponent(message)}`;

export const whatsappLink = createWhatsAppLink();
export const phoneLink = `tel:${shopInfo.phone}`;
