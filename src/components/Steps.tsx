const steps = [
  {
    number: 1,
    title: "Rellena",
    description: "Ingresa tu info en nuestro formulario inteligente."
  },
  {
    number: 2,
    title: "Previsualiza",
    description: "Mira cómo queda tu documento."
  },
  {
    number: 3,
    title: "Paga",
    description: "Envía S/ 0.50 a nuestro número de Yape o Plin."
  },
  {
    number: 4,
    title: "Recibe",
    description: "Valida tu pago y descarga tu PDF al instante."
  }
];

const Steps = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            ¿Cómo obtener mi CV por 50 céntimos?
          </h2>
          <p className="text-muted-foreground text-lg">
            Solo 4 pasos simples te separan de tu CV profesional
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative text-center animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-1/2 w-full h-0.5 bg-border" />
              )}
              
              {/* Step number */}
              <div className="relative z-10 w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-card">
                <span className="text-primary-foreground text-3xl font-extrabold">
                  {step.number}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Steps;
