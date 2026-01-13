import { Sparkles, Zap, CreditCard, FileText } from "lucide-react";

const benefits = [
  {
    icon: Sparkles,
    title: "Diseños que destacan",
    description: "Plantillas modernas probadas por reclutadores."
  },
  {
    icon: Zap,
    title: "Fácil y Rápido",
    description: "Solo llenas tus datos y nuestra web hace la magia."
  },
  {
    icon: CreditCard,
    title: "Pago al instante",
    description: "Aceptamos Yape y Plin sin comisiones extra."
  },
  {
    icon: FileText,
    title: "Formato PDF",
    description: "Listo para enviar por correo o LinkedIn."
  }
];

const Benefits = () => {
  return (
    <section id="beneficios" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            ¿Por qué CV Express?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Todo lo que necesitas para conseguir ese trabajo que mereces
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="bg-card p-6 rounded-xl border border-border shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-5">
                <benefit.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
