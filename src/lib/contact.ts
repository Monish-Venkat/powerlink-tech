/** Single source of truth for the one conversion path on this site. */
export const PHONE_DISPLAY = '+91 99018 93191';
export const PHONE_TEL = '+919901893191';
const WA_ID = '919901893191';

export const whatsappHref = (subject: string) =>
  `https://wa.me/${WA_ID}?text=${encodeURIComponent(
    `Hi PowerLink! I'm interested in ${subject}. Could you share details and a quote?`
  )}`;

export const openWhatsApp = (subject: string) => {
  window.open(whatsappHref(subject), '_blank', 'noopener,noreferrer');
};

export const EMAIL = 'info@powerlinktechnologies.in';
export const EMAIL_HREF = `mailto:info@powerlinktechnologies.in?subject=${encodeURIComponent(
  'Enquiry from powerlinktechnologies.in'
)}`;
export const ADDRESS =
  '#67/68, Papamma Layout, 4th Cross, DMart Road, Ramamurthy Nagar, Bangalore - 560016';
export const MAP_URL = 'https://maps.app.goo.gl/GAfCcJqLZTutJvi48';
export const HOURS = 'Mon – Sat, 9:00 AM – 7:00 PM';
