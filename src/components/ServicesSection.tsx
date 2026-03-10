import { motion } from "framer-motion";
import { Sparkles, Heart, Scissors, GemIcon, Users, Home } from "lucide-react";

const services = [
  { icon: Sparkles, title: "Макияж с накладными ресницами", description: "Профессиональный свадебный макияж" },
  { icon: Heart, title: "Помогу с выбором платья", description: "Подберём идеальный образ вместе" },
  { icon: Scissors, title: "Прическа на Вашу длину", description: "Элегантные свадебные причёски" },
  { icon: GemIcon, title: "Репетиция образа", description: "Пробный свадебный стиль заранее" },
  { icon: Users, title: "Причёска подружкам", description: "Стиль для подружек невесты" },
  { icon: Home, title: "Приеду к Вам домой", description: "Удобный выезд на дом" },
];

const ServicesSection = () => {
  return (
    <section className="py-24 bg-secondary/30" id="services">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-body text-sm uppercase tracking-[0.3em] mb-4">Услуги</p>
          <h2 className="font-heading text-5xl md:text-6xl font-light text-foreground">
            Сделаю для Вас
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-background p-8 text-center shadow-card hover:shadow-elegant transition-all duration-500 rounded-sm"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-medium text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm font-light">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
