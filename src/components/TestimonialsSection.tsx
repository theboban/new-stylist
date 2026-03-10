import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Александра",
    text: "Татьяна, спасибо огромное за превосходный свадебный образ! Вы Мастер своего дела))) Теперь праздничные образы только к Вам)))",
  },
  {
    name: "Ирина",
    text: "Танечка, ты прекрасный мастер, отличный профессионал! Побывав у тебя, просто больше не хочется посещать других мастеров! Ты просто творишь чудеса, спасибо тебе за это!",
  },
  {
    name: "Кристина",
    text: "Делала у Татьяны макияж и укладку к фотосессии. Очень приятная девушка и хороший профессионал, я осталась очень довольна результатом. Таня, спасибо большое!",
  },
];

const TestimonialsSection = () => {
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
          <p className="text-primary font-body text-sm uppercase tracking-[0.3em] mb-4">Отзывы</p>
          <h2 className="font-heading text-5xl md:text-6xl font-light text-foreground">
            Счастливые невесты
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-secondary/30 p-8 rounded-sm relative"
            >
              <Quote className="w-8 h-8 text-primary/20 mb-4" />
              <p className="text-muted-foreground font-light leading-relaxed mb-6 italic">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary font-heading text-lg">{t.name[0]}</span>
                </div>
                <span className="font-heading text-lg text-foreground">{t.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
