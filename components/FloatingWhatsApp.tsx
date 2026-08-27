import { WhatsAppIcon } from "@/components/BrandIcons";
import { contact } from "@/lib/contact";

export default function FloatingWhatsApp() {
  return (
    <a
      href={contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Tanvir on WhatsApp at ${contact.phoneDisplay}`}
      className="group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-[70] flex min-h-14 items-center rounded-full border border-white/20 bg-[#25D366] p-2 text-white shadow-[0_18px_50px_rgba(37,211,102,0.32)] transition duration-300 hover:-translate-y-1 hover:bg-[#20bd5a] focus-visible:outline-white sm:right-6"
    >
      <span className="max-w-0 overflow-hidden whitespace-nowrap pl-0 text-sm font-bold opacity-0 transition-all duration-300 group-hover:max-w-40 group-hover:pl-3 group-hover:pr-2 group-hover:opacity-100 group-focus-visible:max-w-40 group-focus-visible:pl-3 group-focus-visible:pr-2 group-focus-visible:opacity-100">
        Chat on WhatsApp
      </span>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15">
        <WhatsAppIcon className="h-6 w-6" />
      </span>
    </a>
  );
}
