import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Globe, Code } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 px-4 md:px-8 max-w-4xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass-card p-8 md:p-16 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-blue-500/5 to-violet-500/5 -z-10"></div>
        
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white/90">Let's build something together.</h2>
        <p className="text-white/60 mb-12 font-light max-w-xl mx-auto text-lg">
          Whether you have a project in mind or just want to say hi, my inbox is always open.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 mb-12">
          <div className="flex items-center gap-3 text-white/80 hover:text-white transition-colors">
            <div className="p-3 bg-white/5 rounded-full border border-white/10">
              <MapPin className="w-5 h-5" />
            </div>
            <span>Dubai, UAE</span>
          </div>
          
          <a href="tel:+971544988909" className="flex items-center gap-3 text-white/80 hover:text-white transition-colors">
            <div className="p-3 bg-white/5 rounded-full border border-white/10">
              <Phone className="w-5 h-5" />
            </div>
            <span>+971-54-498-8909</span>
          </a>
          
          <a href="mailto:rajabshahzad101@gmail.com" className="flex items-center gap-3 text-white/80 hover:text-white transition-colors">
            <div className="p-3 bg-white/5 rounded-full border border-white/10">
              <Mail className="w-5 h-5" />
            </div>
            <span>rajabshahzad101@gmail.com</span>
          </a>
        </div>

        <div className="flex items-center justify-center gap-6">
          <a href="#" className="p-4 bg-white/5 rounded-full border border-white/10 text-white/70 hover:text-white hover:bg-white/10 hover:-translate-y-1 transition-all">
            <Globe className="w-6 h-6" />
          </a>
          <a href="#" className="p-4 bg-white/5 rounded-full border border-white/10 text-white/70 hover:text-white hover:bg-white/10 hover:-translate-y-1 transition-all">
            <Code className="w-6 h-6" />
          </a>
        </div>
      </motion.div>
      
      <div className="mt-16 text-white/40 text-sm font-light">
        © {new Date().getFullYear()} Rajab Shahzad. All rights reserved.
      </div>
    </section>
  );
};
