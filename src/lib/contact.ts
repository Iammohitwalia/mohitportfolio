import { UPWORK } from "@/lib/data";

/** WhatsApp is only used as the destination for the contact form. The number is never rendered on the page. */
const WHATSAPP = "https://wa.me/917018629215";

export function whatsappUrl(message: string) {
  return `${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export { UPWORK };
