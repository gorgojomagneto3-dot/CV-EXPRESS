import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-cv.jpg";

const Hero = () => {
  return (
    <section id="inicio" className="gradient-hero min-h-[85vh] flex items-center relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-primary-foreground animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Tu próximo empleo empieza con un buen CV
            </h1>
            <p className="text-lg md:text-xl opacity-90 mb-8 leading-relaxed max-w-lg">
              Deja de luchar con el formato. Crea un Currículum Vitae profesional, ordenado y efectivo en menos de 5 minutos.
            </p>
            
            {/* Price box */}
            <div className="inline-block bg-accent rounded-xl p-5 mb-8 shadow-button animate-pulse-glow">
              <p className="text-accent-foreground text-sm font-semibold uppercase tracking-wider mb-1">
                Oferta Especial
              </p>
              <p className="text-accent-foreground text-4xl font-extrabold">
                Solo S/ 0.50
              </p>
              <p className="text-accent-foreground/80 text-sm">
                (Cincuenta céntimos)
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a href="https://cv-express.dpovi.me/" target="_blank" rel="noopener noreferrer">
                <Button variant="hero" size="lg" className="group">
                  Empezar a Crear mi CV
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </a>
              <p className="text-primary-foreground/70 text-sm">
                Pago seguro con Yape o Plin
              </p>
            </div>
          </div>
          
          <div className="relative animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              <img 
                src={heroImage} 
                alt="Profesional con CV" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
