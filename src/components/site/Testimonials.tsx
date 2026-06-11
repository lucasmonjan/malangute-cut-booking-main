import { Star, Quote } from "lucide-react";
import { Card } from "@/components/ui/card";

const testimonials = [
  {
    name: "Bernardo",
    role: "Cliente há 2 anos",
    text: "Sem dúvida a melhor barbearia de Maputo. Atendimento impecável e o resultado é sempre top.",
  },
  {
    name: "Helio",
    role: "Cliente há 1 anos",
    text: ".",
  },
  {
    name: "Lucas",
    role: "Cliente fiel",
    text: "Ambiente acolhedor, profissionais atenciosos. Saio sempre com a barba e o corte perfeitos.",
  },
  {
    name: "Zefanias",
    role: "Novo cliente",
    text: "Agendei pelo WhatsApp em segundos. Recomendo a todos que procuram qualidade e estilo.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-gradient-soft relative">
      <div className="container">
        <div className="text-center mb-14 animate-fade-in-up">
          <span className="text-accent font-semibold text-sm tracking-widest uppercase">Depoimentos</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            O que dizem os <span className="text-gradient">nossos clientes</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Card
              key={t.name}
              className="p-7 relative border-border bg-card hover:shadow-elegant hover:-translate-y-1 transition-smooth animate-fade-in-up"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-accent/20" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground/90 mb-6 leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-11 h-11 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials; 
    