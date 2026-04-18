import { motion } from 'framer-motion';

export const About = () => {
  return (
    <section id="about" className="py-24 px-4 md:px-8 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="glass-card p-8 md:p-12 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl -z-10 -translate-x-1/2 translate-y-1/2"></div>
        
        <h2 className="text-3xl md:text-5xl font-bold mb-8 text-white/90">About Me</h2>
        
        <div className="text-lg md:text-xl leading-relaxed text-white/70 font-light space-y-6">
          <p>
            I am a dependable, team-oriented IT student with a strong foundation in full-stack development, content creation, and project management. 
          </p>
          <p>
            I thrive on solving complex problems—whether that is building web platforms, pushing the boundaries of AI-driven media, or executing large-scale events. 
          </p>
          <p>
            Outside of development and design, I keep my energy flowing through music, basketball, cycling, and skating.
          </p>
        </div>
      </motion.div>
    </section>
  );
};
