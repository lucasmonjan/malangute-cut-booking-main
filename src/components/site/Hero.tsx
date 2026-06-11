import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-barber.jpg";

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background image + gradient */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImg}
          alt="Barbeiro profissional fazendo corte moderno"
          width={1536}
          height={1024}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      <div className="container grid md:grid-cols-2 gap-10 items-center py-16">
        <div className="animate-fade-in-up text-primary-foreground">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-foreground/10 backdrop-blur border border-primary-foreground/20 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Barbearia premium em Moçambique
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.05] tracking-tight mb-6">
            Estilo que define sua <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-300 to-primary-foreground">personalidade</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/85 max-w-lg mb-8">
            Cortes modernos, profissionais e com qualidade garantida. A sua imagem é a nossa prioridade.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild variant="hero" size="xl">
              <a href="#agendamento">
                Agendar Agora <ArrowRight className="ml-1" />
              </a>
            </Button>
            <Button asChild variant="glass" size="xl">
              <a href="#servicos">Ver Serviços</a>
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            {[
              { n: "500+", l: "Clientes" },
              { n: "5★", l: "Avaliação" },
              { n: "3+", l: "Anos" },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-3xl font-bold">{s.n}</div>
                <div className="text-sm text-primary-foreground/70">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary-foreground/60 text-xs tracking-widest animate-float">
        SCROLL ↓
      </div>
    </section>
  );
};

export default Hero;
