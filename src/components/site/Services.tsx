import { Scissors, User, Droplets, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";

export const services = [
  {
    icon: User,
    name: "Corte Normal",
    price: "50 MZN",
    description: "Corte profissional adaptado ao seu estilo, com acabamento preciso.",
  },
  {
    icon: Scissors,
    name: "Corte + Barba",
    price: "75 MZN",
    description: "Combo completo: corte moderno e barba alinhada com toalha quente.",
  },
  {
    icon: Sparkles,
    name: "Barba",
    price: "30 MZN",
    description: "Desenho, aparo e hidratação da barba com produtos premium.",
  },
  {
    icon: Droplets,
    name: "Tratamento Capilar",
    price: "350 MZN",
    description: "Hidratação profunda, massagem e cuidado completo do couro cabeludo.",
  },
];

const Services = () => {
  return (
    <section id="servicos" className="py-24 bg-gradient-soft relative overflow-hidden">
      <div className="container relative">
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="text-accent font-semibold text-sm tracking-widest uppercase">Nossos Serviços</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            Experiência de <span className="text-gradient">primeira classe</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Oferecemos uma gama completa de serviços para manter o seu estilo sempre impecável.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <Card
              key={s.name}
              className="group p-7 border-border bg-card hover:shadow-elegant hover:-translate-y-2 transition-smooth cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-6 transition-smooth shadow-elegant">
                <s.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2">{s.name}</h3>
              <p className="text-sm text-muted-foreground mb-4 min-h-[48px]">{s.description}</p>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className="text-2xl font-bold text-gradient">{s.price}</span>
                <a
                  href="#agendamento"
                  className="text-sm font-semibold text-accent hover:underline"
                >
                  Agendar →
                </a>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
