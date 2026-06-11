import { Award, Users, Clock, Heart } from "lucide-react";

const highlights = [
  { icon: Award, title: "Profissionalismo", text: "Equipe treinada e certificada para oferecer o melhor." },
  { icon: Clock, title: "Experiência", text: "Anos de dedicação ao cuidado masculino moderno." },
  { icon: Heart, title: "Qualidade", text: "Atendimento personalizado e produtos premium." },
  { icon: Users, title: "Comunidade", text: "Mais de 500 clientes satisfeitos e fidelizados." },
];

const About = () => {
  return (
    <section id="sobre" className="py-24 relative overflow-hidden">
      <div className="container grid lg:grid-cols-2 gap-16 items-center">
        <div className="animate-fade-in-up">
          <span className="text-accent font-semibold text-sm tracking-widest uppercase">Sobre Nós</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-6">
            Mais que uma barbearia, <span className="text-gradient">uma experiência</span>
          </h2>
          <p className="text-muted-foreground mb-5 leading-relaxed">
            Na <strong className="text-foreground">Malangute Curtheir</strong>, acreditamos que um bom corte transforma.
            Combinamos técnica, estilo e atendimento cuidadoso para que cada cliente saia com mais do que um visual novo — saia com confiança.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            O nosso espaço é pensado para quem valoriza detalhe, conforto e resultados profissionais.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {highlights.map((h, i) => (
            <div
              key={h.title}
              className="p-6 rounded-2xl bg-card border border-border shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-smooth animate-fade-in-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 shadow-elegant">
                <h.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-bold text-lg mb-1">{h.title}</h3>
              <p className="text-sm text-muted-foreground">{h.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
