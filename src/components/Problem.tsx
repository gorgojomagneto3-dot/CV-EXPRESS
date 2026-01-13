import { CheckCircle } from "lucide-react";

const solutions = [
  {
    title: "Estructura Correcta",
    description: "Información organizada jerárquicamente. Tu experiencia y habilidades destacan desde el primer vistazo."
  },
  {
    title: "Diseño Limpio",
    description: "Colores y tipografías profesionales que causan buena impresión sin ser excesivos."
  },
  {
    title: "Descarga Inmediata",
    description: "Sin marcas de agua molestas tras el pago. Tu CV listo para enviar donde quieras."
  }
];

const Problem = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            ¿Tu CV actual no pasa los filtros?
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Los reclutadores tardan solo <span className="text-accent font-bold">6 segundos</span> en revisar un CV. Si está desordenado, pierdes la oportunidad.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div 
              key={index}
              className="bg-card p-8 rounded-xl shadow-card animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle className="w-6 h-6 text-success flex-shrink-0" />
                <h3 className="text-xl font-bold text-foreground">
                  {solution.title}
                </h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {solution.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problem;
