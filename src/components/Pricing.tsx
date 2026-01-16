import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import paymentImage from "@/assets/payment-phone.jpg";

const features = [
  "Acceso a plantillas profesionales",
  "Diseño optimizado para reclutadores",
  "Descarga inmediata en PDF",
  "Sin marcas de agua",
  "Sin pagos recurrentes ni suscripciones",
  "Soporte por WhatsApp"
];

const Pricing = () => {
  return (
    <section id="precio" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            El precio más bajo del Perú 🇵🇪
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Creemos que todos merecen un CV digno para buscar trabajo, sin gastar de más.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          {/* Pricing card */}
          <div className="bg-card rounded-2xl p-8 md:p-10 shadow-elevated border border-border animate-scale-in">
            <div className="text-center mb-8">
              <span className="inline-block bg-accent/10 text-accent font-semibold px-4 py-2 rounded-full text-sm mb-6">
                Oferta de Lanzamiento
              </span>
              <div className="mb-2">
                <span className="text-6xl md:text-7xl font-extrabold text-foreground">S/ 0.50</span>
              </div>
              <p className="text-muted-foreground">Cincuenta céntimos peruanos</p>
            </div>
            
            <div className="space-y-4 mb-8">
              <h4 className="font-bold text-foreground text-lg">Incluye:</h4>
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-success flex-shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>
            
            {/* Payment methods */}
            <div className="border-t border-border pt-6 mb-8">
              <p className="text-sm text-muted-foreground mb-4 text-center">Métodos de Pago Aceptados</p>
              <div className="flex justify-center gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-2 mx-auto overflow-hidden">
                    <img src="https://images.seeklogo.com/logo-png/39/1/yape-app-logo-png_seeklogo-399697.png" alt="Yape" className="w-full h-full object-contain" />
                  </div>
                  <p className="font-semibold text-foreground text-sm">Yape</p>
                  <p className="text-xs text-muted-foreground">Instantáneo</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-2 mx-auto overflow-hidden">
                    <img src="https://images.seeklogo.com/logo-png/38/1/plin-logo-png_seeklogo-386806.png" alt="Plin" className="w-full h-full object-contain" />
                  </div>
                  <p className="font-semibold text-foreground text-sm">Plin</p>
                  <p className="text-xs text-muted-foreground">Instantáneo</p>
                </div>
              </div>
            </div>
            
            <a href="https://cv-express.dpovi.me/" target="_blank" rel="noopener noreferrer" className="block">
              <Button variant="cta" size="lg" className="w-full group">
                ¡Quiero mi CV Profesional!
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
            
            <p className="text-center text-sm text-muted-foreground mt-4">
              Pago único • Sin cargos ocultos • 100% seguro
            </p>
          </div>
          
          {/* Image */}
          <div className="relative hidden lg:block animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <img 
              src={paymentImage} 
              alt="Pago fácil con smartphone" 
              className="w-full h-auto rounded-2xl shadow-elevated"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
