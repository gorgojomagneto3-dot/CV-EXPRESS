const Footer = () => {
  return (
    <footer className="bg-primary py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-1 text-2xl font-bold">
            <span className="text-primary-foreground">CV</span>
            <span className="text-success">Express</span>
          </div>
          
          <div className="flex items-center gap-8">
            <a href="#inicio" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
              Inicio
            </a>
            <a href="#beneficios" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
              Beneficios
            </a>
            <a href="#precio" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
              Precio
            </a>
          </div>
          
          <p className="text-primary-foreground/50 text-sm">
            © 2024 CV Express. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
