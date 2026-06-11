import { useState } from "react";
import { z } from "zod";
import { Calendar, Clock, Phone, User, Scissors, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { services } from "./Services";

const bookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nome deve ter pelo menos 2 caracteres")
    .max(100, "Nome muito longo"),
  phone: z
    .string()
    .trim()
    .min(8, "Telefone inválido")
    .max(20, "Telefone muito longo")
    .regex(/^[\d\s+()-]+$/, "Telefone inválido"),
  service: z.string().min(1, "Selecione um serviço"),
  date: z.string().min(1, "Selecione uma data"),
  time: z.string().min(1, "Selecione uma hora"),
});

const WHATSAPP_NUMBER = "258879671444";

const Booking = () => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });

  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = bookingSchema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }

    setLoading(true);
    const { name, phone, service, date, time } = result.data;
    const message = `Olá, gostaria de agendar um corte:\n\nNome: ${name}\nTelefone: ${phone}\nServiço: ${service}\nData: ${date}\nHora: ${time}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    setTimeout(() => {
      window.open(url, "_blank");
      toast.success("Agendamento enviado! Redirecionando para WhatsApp...");
      setLoading(false);
    }, 400);
  };

  return (
    <section id="agendamento" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-primary -z-10" />
      <div className="absolute inset-0 -z-10 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-primary-foreground blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-primary-foreground blur-3xl" />
      </div>

      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-12 text-primary-foreground animate-fade-in-up">
          <span className="font-semibold text-sm tracking-widest uppercase opacity-80">
            Agendamento
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            Marque o seu horário
          </h2>
          <p className="opacity-85">
            Preencha os dados e seremos notificados diretamente no WhatsApp.
          </p>
        </div>

        <Card className="max-w-2xl mx-auto p-8 md:p-10 shadow-elegant animate-fade-in-up">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label htmlFor="name" className="flex items-center gap-2">
                  <User className="w-4 h-4 text-accent" /> Nome completo
                </Label>
                <Input
                  id="name"
                  placeholder="Seu nome"
                  maxLength={100}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-accent" /> Telefone
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+258 84 000 0000"
                  maxLength={20}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Scissors className="w-4 h-4 text-accent" /> Serviço desejado
              </Label>
              <Select
                value={form.service}
                onValueChange={(v) => setForm({ ...form, service: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione um serviço" />
                </SelectTrigger>
                <SelectContent>
                  {services.map((s) => (
                    <SelectItem key={s.name} value={`${s.name} (${s.price})`}>
                      {s.name} — {s.price}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label htmlFor="date" className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-accent" /> Data
                </Label>
                <Input
                  id="date"
                  type="date"
                  min={today}
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="time" className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-accent" /> Hora
                </Label>
                <Input
                  id="time"
                  type="time"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="hero"
              size="xl"
              className="w-full"
              disabled={loading}
            >
              {loading ? "A enviar..." : (
                <>
                  Confirmar Agendamento <Send className="ml-1 w-4 h-4" />
                </>
              )}
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              Ao confirmar, será redirecionado para o WhatsApp com a sua mensagem pronta.
            </p>
          </form>
        </Card>
      </div>
    </section>
  );
};

export default Booking;
