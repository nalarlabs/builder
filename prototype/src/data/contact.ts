// How sellers reach our team from the dashboard. The one place to change it.
// WhatsApp number in international form, digits only (62..., no + or spaces). Empty: the button says it is a demo.
export const CONTACT_WHATSAPP: string = ''

export const contactUrl = (message: string, number = CONTACT_WHATSAPP) =>
  number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : null
