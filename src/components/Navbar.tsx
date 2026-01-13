import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-1 text-2xl font-bold">
          <span className="text-primary">CV</span>
          <span className="text-success">Express</span>
        </a>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#inicio" className="text-foreground/80 hover:text-foreground transition-colors font-medium">
            Inicio
          </a>
          <a href="#beneficios" className="text-foreground/80 hover:text-foreground transition-colors font-medium">
            Beneficios
          </a>
          <a href="#precio" className="text-foreground/80 hover:text-foreground transition-colors font-medium">
            Precio
          </a>
        </div>

        <Button variant="cta" size="sm">
          Crear CV
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
