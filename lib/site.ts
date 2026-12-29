export const WHATSAPP_NUMBER = "2349040355802";
export const WHATSAPP_DISPLAY = "0904 035 5802";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const unsplash = (id: string, width = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

export const IMAGES = {
  hero: unsplash("1564013799919-ab600027ffc6", 2000),
  interior: unsplash("1600210492486-724fe5c67fb0"),
  duplex: unsplash("1613490493576-7fde63acd811"),
  bungalow: unsplash("1600585154340-be6161a56a0c"),
  apartment: unsplash("1600047509807-ba8f99d2cdde"),
  flat: unsplash("1600607687939-ce8a6c25118c"),
  landHome: unsplash("1580587771525-78b9dba3b914"),
  luxury: unsplash("1600596542815-ffad4c1539a9"),
  living: unsplash("1600566753086-00f18fb6b3ea"),
  dining: unsplash("1600607687920-4e2a09cf159d"),
  lounge: unsplash("1600121848594-d8644e57abab"),
  pool: unsplash("1512917774080-9991f1c4c750"),
};

export const FOOTER_PHOTOS = [IMAGES.duplex, IMAGES.luxury, IMAGES.interior, IMAGES.pool];
