const Footer = () => {
  return (
    <footer className="py-8 bg-foreground border-t border-primary-foreground/10">
      <div className="container mx-auto px-6 text-center">
        <p className="font-heading text-2xl text-primary-foreground/60 mb-2">Ваш Стиль</p>
        <p className="text-primary-foreground/40 text-sm font-light">
          © {new Date().getFullYear()} Свадебный стилист Мария Иванова
        </p>
      </div>
    </footer>
  );
};

export default Footer;
