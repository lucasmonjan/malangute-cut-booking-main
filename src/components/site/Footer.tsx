import { Scissors, Phone, Instagram, Facebook, MessageCircle, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contacto" className="bg-primary text-primary-foreground pt-16 pb-8 relative overflow-hidden">
      <div className="container relative">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-5">
              <span className="w-10 h-10 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 flex items-center justify-center">
                <Scissors className="w-5 h-5" />
              </span>
              <div>
                <div className="font-bold text-lg">Malangute</div>
                <div className="text-xs opacity-70 -mt-0.5">Curtheir</div>
              </div>
            </div>
            <p className="text-sm opacity-80 max-w-xs">
              Estilo, qualidade e atendimento profissional para o homem moderno.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm opacity-90">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4" />
                <a href="https://wa.me/258879671444" className="hover:underline">
                  +258 87 967 1444
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4" />
                <a href="https://wa.me/258879671444" className="hover:underline">
                  WhatsApp disponível
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4" />
                Maputo, Moçambique
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Siga-nos</h4>
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Facebook, href: "#", label: "Facebook" },
                { icon: MessageCircle, href: "https://wa.me/258879671444", label: "WhatsApp" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-11 h-11 rounded-xl bg-primary-foreground/10 border border-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground hover:text-primary transition-smooth"
                >
                  <s.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-primary-foreground/15 text-center text-sm opacity-70">
          © {new Date().getFullYear()} Malangute Curtheir. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
