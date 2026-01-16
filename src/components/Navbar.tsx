import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center">
          <Logo className="h-10 w-auto" />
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

        <a href="https://cv-express.dpovi.me/" target="_blank" rel="noopener noreferrer">
          <Button variant="cta" size="sm">
            Crear CV
          </Button>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
