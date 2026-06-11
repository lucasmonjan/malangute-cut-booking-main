import { MessageCircle } from "lucide-react";

const WhatsappFloat = () => (
  <a
    href="https://wa.me/258879671444"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Fale conosco no WhatsApp"
    className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[hsl(142_70%_45%)] text-white flex items-center justify-center shadow-elegant hover:scale-110 transition-smooth animate-float"
  >
    <MessageCircle className="w-7 h-7" />
    <span className="absolute inset-0 rounded-full bg-[hsl(142_70%_45%)] animate-ping opacity-20" />
  </a>
);

export default WhatsappFloat;
