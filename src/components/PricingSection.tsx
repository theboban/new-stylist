import { motion } from "framer-motion";
import { Check } from "lucide-react";

const packages = [
  {
    name: "Эконом",
    price: "6 000 ₽",
    features: [
      "Предварительная встреча и обсуждение образа",
      "Макияж с накладными ресницами",
      "Прическа на вашу длину волос с использованием доп. средств",
      "Выезд к вам домой (в пределах КАД)",
    ],
    featured: false,
  },
  {
    name: "Стандарт",
    price: "8 000 ₽",
    features: [
      "Предварительная встреча и обсуждение образа",
      "Репетиция свадебного образа у меня",
      "Макияж с накладными ресницами",
      "Прическа (с подкладкой для объёма, накладными прядями, шпильками, невидимками и украшениями)",
      "Выезд к вам домой в пределах КАД",
    ],
    featured: true,
  },
];

const PricingSection = () => {
  return (
    <section className="py-24 bg-secondary/30" id="pricing">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-body text-sm uppercase tracking-[0.3em] mb-4">Тарифы</p>
          <h2 className="font-heading text-5xl md:text-6xl font-light text-foreground">
            Цены на услуги
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`p-10 rounded-sm transition-all duration-300 ${
                pkg.featured
                  ? "bg-foreground text-primary-foreground shadow-elegant"
                  : "bg-background shadow-card"
              }`}
            >
              <p className={`font-body text-sm uppercase tracking-[0.2em] mb-2 ${
                pkg.featured ? "text-primary-foreground/60" : "text-primary"
              }`}>
                Пакет
              </p>
              <h3 className="font-heading text-3xl font-light mb-2">{pkg.name}</h3>
              <p className="font-heading text-5xl font-light mb-8">{pkg.price}</p>
              <ul className="space-y-4 mb-10">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                      pkg.featured ? "text-primary-foreground/60" : "text-primary"
                    }`} />
                    <span className={`text-sm font-light leading-relaxed ${
                      pkg.featured ? "text-primary-foreground/80" : "text-muted-foreground"
                    }`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`block text-center px-8 py-4 font-body text-sm uppercase tracking-widest transition-all duration-300 ${
                  pkg.featured
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border border-foreground/20 text-foreground hover:bg-foreground hover:text-primary-foreground"
                }`}
              >
                Выбрать
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
