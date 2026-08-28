import { WhatsAppIcon } from "@/components/BrandIcons";
import { contact } from "@/lib/contact";

export default function FloatingWhatsApp() {
  return (
    <a
      href={contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Tanvir on WhatsApp at ${contact.phoneDisplay}`}
      className="group fixed z-[70] flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-[#25D366] p-1.5 text-white shadow-[0_18px_50px_rgba(37,211,102,0.32)] transition duration-300 hover:-translate-y-1 hover:bg-[#20bd5a] focus-visible:outline-white sm:h-auto sm:w-auto sm:min-h-14 sm:justify-start sm:p-2"
      style={{
        right: "calc(0.75rem + env(safe-area-inset-right))",
        bottom: "calc(0.75rem + env(safe-area-inset-bottom))",
      }}
    >
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap pl-0 text-sm font-bold opacity-0 transition-all duration-300 sm:block sm:group-hover:max-w-40 sm:group-hover:pl-3 sm:group-hover:pr-2 sm:group-hover:opacity-100 sm:group-focus-visible:max-w-40 sm:group-focus-visible:pl-3 sm:group-focus-visible:pr-2 sm:group-focus-visible:opacity-100">
        Chat on WhatsApp
      </span>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 sm:h-10 sm:w-10">
        <WhatsAppIcon className="h-5 w-5 sm:h-6 sm:w-6" />
      </span>
    </a>
  );
}
