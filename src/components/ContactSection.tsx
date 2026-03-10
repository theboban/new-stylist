import { motion } from "framer-motion";
import { useState } from "react";
import { Phone, Mail, Send } from "lucide-react";
import { toast } from "sonner";

const ContactSection = () => {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Спасибо! Я свяжусь с Вами в ближайшее время!");
    setName("");
    setContact("");
  };

  return (
    <section className="py-24 bg-foreground" id="contact">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-primary font-body text-sm uppercase tracking-[0.3em] mb-4">Контакты</p>
            <h2 className="font-heading text-5xl md:text-6xl font-light text-primary-foreground mb-8">
              Связаться со мной <span className="italic">легко!</span>
            </h2>
            <p className="text-primary-foreground/60 font-light leading-relaxed mb-10">
              Заполните форму и я свяжусь с Вами в ближайшее время. 
              Или позвоните мне напрямую!
            </p>
            <div className="space-y-4">
              <a href="tel:+79811119514" className="flex items-center gap-4 text-primary-foreground/80 hover:text-primary transition-colors">
                <Phone className="w-5 h-5" />
                <span className="font-light">8 (981) 111-95-14</span>
              </a>
              <a href="mailto:info@example.com" className="flex items-center gap-4 text-primary-foreground/80 hover:text-primary transition-colors">
                <Mail className="w-5 h-5" />
                <span className="font-light">Написать на почту</span>
              </a>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div>
              <label className="block text-primary-foreground/60 text-sm font-body uppercase tracking-widest mb-2">
                Представьтесь
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-transparent border-b border-primary-foreground/20 text-primary-foreground py-3 px-0 font-light focus:outline-none focus:border-primary transition-colors"
                placeholder="Ваше имя"
              />
            </div>
            <div>
              <label className="block text-primary-foreground/60 text-sm font-body uppercase tracking-widest mb-2">
                Контакт
              </label>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                required
                className="w-full bg-transparent border-b border-primary-foreground/20 text-primary-foreground py-3 px-0 font-light focus:outline-none focus:border-primary transition-colors"
                placeholder="Телефон или e-mail"
              />
            </div>
            <button
              type="submit"
              className="mt-4 flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-body text-sm uppercase tracking-widest hover:bg-primary/90 transition-all duration-300"
            >
              <Send className="w-4 h-4" />
              Отправить
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
