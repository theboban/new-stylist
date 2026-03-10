import { motion } from "framer-motion";
import aboutImg from "@/assets/about-beauty.jpg";

const AboutSection = () => {
  return (
    <section className="py-24" id="about">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src={aboutImg}
              alt="Профессиональная косметика"
              className="w-full aspect-square object-cover rounded-sm shadow-elegant"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-sm -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-primary font-body text-sm uppercase tracking-[0.3em] mb-4">Обо мне</p>
            <h2 className="font-heading text-5xl md:text-6xl font-light text-foreground mb-8">
              Здравствуйте!<br />
              <span className="italic">Меня зовут Татьяна</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 font-light">
              Я профессионально создаю стиль: причёска, макияж, свадебный образ, укладка, стрижка, 
              покраска волос любой сложности.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 font-light">
              С помощью косметики и стрижки скорректирую форму лица, уберу покраснения, 
              выровняю тон кожи. Скрою недостатки и подчеркну достоинства вашей внешности.
            </p>
            <a
              href="#contact"
              className="inline-block px-8 py-4 bg-primary text-primary-foreground font-body text-sm uppercase tracking-widest hover:bg-primary/90 transition-all duration-300"
            >
              Связаться со мной
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
