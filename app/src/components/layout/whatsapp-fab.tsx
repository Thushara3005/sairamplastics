import { MessageCircle } from "lucide-react";
import { whatsappGeneral } from "@/lib/site";

export function WhatsappFab() {
  return (
    <a
      href={whatsappGeneral()}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-30 hidden h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg shadow-whatsapp/30 transition-transform hover:scale-105 md:flex"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
