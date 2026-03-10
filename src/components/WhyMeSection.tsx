import { motion } from "framer-motion";
import { Award, Clock, CreditCard, GraduationCap, ThumbsUp } from "lucide-react";

const reasons = [
  { icon: Award, text: "Использую только профессиональную косметику Make Up For Ever, VOv, Mak, Just и др." },
  { icon: Clock, text: "Опыт 8 лет в свадебной стилистике" },
  { icon: CreditCard, text: "Рассрочка, предоплата — удобные условия" },
  { icon: GraduationCap, text: "Красный диплом профессионального образования" },
  { icon: ThumbsUp, text: "Если клиент недоволен — переделаю работу без дополнительной оплаты" },
];

const WhyMeSection = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-body text-sm uppercase tracking-[0.3em] mb-4">Преимущества</p>
          <h2 className="font-heading text-5xl md:text-6xl font-light text-foreground">
            Почему выбирают меня
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex items-start gap-6 p-6 bg-secondary/30 rounded-sm hover:shadow-card transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <reason.icon className="w-5 h-5 text-primary" />
              </div>
              <p className="text-foreground font-light leading-relaxed pt-2">{reason.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyMeSection;
