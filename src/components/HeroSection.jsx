import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with placeholder image and overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1502904550040-7534597429ae?auto=format&fit=crop&w=1920&q=80"
          alt="Chicago youth endurance community"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/80 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 mt-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <span className="inline-block text-accent font-bold tracking-wider uppercase mb-4 shadow-sm text-lg">
            Chicago Youth Endurance Community
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight">
            Building strength that lasts <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              beyond the finish line.
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 mb-10 max-w-2xl leading-relaxed">
            Through swim, bike, run, mentorship, and equitable access programs, Live Grit creates empowering experiences for young people across Chicago.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/contact"
              className="bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-full font-bold text-lg text-center transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/30"
            >
              Contact Live Grit
            </Link>
            <Link
              to="/services"
              className="bg-transparent hover:bg-white/10 backdrop-blur-sm text-white border-2 border-white px-8 py-4 rounded-full font-bold text-lg text-center transition-all hover:-translate-y-1"
            >
              Explore Programs
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
