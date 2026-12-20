import Link from "next/link";
import { MessageCircle, Phone, FileText } from "lucide-react";
import { SITE, tel, whatsappGeneral } from "@/lib/site";

export function MobileActionBar() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-border bg-background/95 backdrop-blur-md md:hidden">
        <a
          href={tel(SITE.phones[0])}
          className="flex flex-col items-center justify-center gap-0.5 py-2.5 text-foreground"
        >
          <Phone className="h-5 w-5" aria-hidden />
          <span className="text-[11px] font-semibold">Call</span>
        </a>
        <a
          href={whatsappGeneral()}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 border-x border-border py-2.5 text-whatsapp"
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          <span className="text-[11px] font-semibold">WhatsApp</span>
        </a>
        <Link
          href="/quote"
          className="flex flex-col items-center justify-center gap-0.5 bg-primary py-2.5 text-primary-foreground"
        >
          <FileText className="h-5 w-5" aria-hidden />
          <span className="text-[11px] font-semibold">Get Quote</span>
        </Link>
      </div>
      <div className="h-16 md:hidden" aria-hidden />
    </>
  );
}
