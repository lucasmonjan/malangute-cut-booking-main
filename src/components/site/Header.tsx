import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { tapScale } from "@/lib/motionPresets";
import { Menu, X, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "#inicio", label: "Início" },
  { href: "#servicos", label: "Serviços" },
  { href: "#agendamento", label: "Agendamento" },
  { href: "#sobre", label: "Sobre" },
  { href: "#contacto", label: "Contacto" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-smooth",
        scrolled
          ? "bg-background/85 backdrop-blur-lg shadow-soft border-b border-border"
          : "bg-transparent"
      )}
    >
      <div className="container flex items-center justify-between py-4">
        <a href="#inicio" className="flex items-center gap-2 group">
          <span className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-elegant group-hover:scale-110 transition-smooth">
            <Scissors className="w-5 h-5 text-primary-foreground" />
          </span>
          <div className="leading-tight">
            <div className="font-bold text-lg tracking-tight">Malangute</div>
            <div className="text-xs text-muted-foreground -mt-0.5">Curtheir</div>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <motion.a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-foreground/80 hover:text-primary relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-accent after:transition-all hover:after:w-full"
              {...tapScale}
            >
              {l.label}
            </motion.a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild variant="hero" size="lg">
            <motion.a href="#agendamento" {...tapScale}>Marcar Corte</motion.a>
          </Button>
        </div>

        <motion.button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg hover:bg-muted transition-smooth"
          aria-label="Menu"
          {...tapScale}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </motion.button>
      </div>

      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-lg border-t border-border animate-fade-in-up">
          <div className="container py-6 flex flex-col gap-4">
            {links.map((l) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium py-2 hover:text-primary"
                {...tapScale}
              >
                {l.label}
              </motion.a>
            ))}
            <Button asChild variant="hero" size="lg" className="mt-2">
              <motion.a href="#agendamento" onClick={() => setOpen(false)} {...tapScale}>Marcar Corte</motion.a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
