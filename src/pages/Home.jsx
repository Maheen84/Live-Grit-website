import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import TestimonialCard from '../components/TestimonialCard';

const CountUp = ({ end, duration = 2 }) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const stepTime = Math.abs(Math.floor((duration * 1000) / end));
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, stepTime);
      return () => clearInterval(timer);
    }
  }, [inView, end, duration]);

  return <span ref={ref}>{count}</span>;
};

export default function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div>
      <Helmet>
        <title>Live Grit SOARS | Youth Endurance Programs in Chicago</title>
        <meta name="description" content="Live Grit SOARS creates empowering experiences for young people across Chicago through swim, bike, run, mentorship, and equitable access programs." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1502904550040-7534597429ae?w=1600&q=80"
            alt="Chicago youth endurance community"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/55"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 lg:pl-20 text-left">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl md:text-[4.5rem] font-bold text-white leading-tight mb-8">
              Building Strength That Lasts Beyond The Finish Line.
            </h1>
            <p className="text-xl md:text-2xl text-slate-200 mb-10 max-w-3xl leading-relaxed font-light">
              Through swim, bike, run, mentorship, and equitable access programs, Live Grit SOARS creates empowering experiences for young people across Chicago.
            </p>
            <div className="flex flex-col sm:flex-row justify-start gap-6">
              <Link
                to="/get-involved"
                className="bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-full font-bold text-lg text-center transition-all shadow-lg hover:shadow-primary/30 hover:-translate-y-1"
              >
                Donate Now
              </Link>
              <Link
                to="/programs"
                className="bg-transparent hover:bg-white/10 text-white border-2 border-white px-10 py-4 rounded-full font-bold text-lg text-center transition-all hover:-translate-y-1"
              >
                Explore Programs
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-navy py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            <motion.div variants={fadeInUp} className="flex flex-col">
              <span className="text-4xl md:text-6xl font-extrabold text-primary mb-2">
                <CountUp end={500} duration={2} />+
              </span>
              <span className="text-white font-medium uppercase tracking-wider text-sm">Kids Served</span>
            </motion.div>
            <motion.div variants={fadeInUp} className="flex flex-col">
              <span className="text-4xl md:text-6xl font-extrabold text-primary mb-2">
                <CountUp end={12} duration={1.5} />+
              </span>
              <span className="text-white font-medium uppercase tracking-wider text-sm">Years Running</span>
            </motion.div>
            <motion.div variants={fadeInUp} className="flex flex-col">
              <span className="text-4xl md:text-6xl font-extrabold text-primary mb-2">
                <CountUp end={3} duration={1} />
              </span>
              <span className="text-white font-medium uppercase tracking-wider text-sm">Active Programs</span>
            </motion.div>
            <motion.div variants={fadeInUp} className="flex flex-col">
              <span className="text-4xl md:text-6xl font-extrabold text-primary mb-2">
                <CountUp end={100} duration={2} />+
              </span>
              <span className="text-white font-medium uppercase tracking-wider text-sm">Volunteers</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="border-l-[6px] border-primary pl-8"
            >
              <span className="text-primary font-bold tracking-widest uppercase mb-4 block text-sm">Our Mission</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-navy mb-6 leading-tight">
                To support Chicago's youth in developing their mental and physical strength through the sport of triathlon.
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed font-light">
                Whether our athletes are learning to swim, riding a bike or training for a run, our programs aim to open doors to empowering experiences and positive role models. Our focus is as much on mental well-being as it is on physical well-being.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80" 
                alt="Triathlon training" 
                className="w-full h-[500px] object-cover rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.08)]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-24 bg-offwhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <span className="text-primary font-bold tracking-widest uppercase mb-3 block text-sm">Programs</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-navy">Support for every stage of the journey.</h2>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {/* Program 1 */}
            <motion.div variants={fadeInUp} className="bg-white overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-2 flex flex-col group border-t-[6px] border-transparent hover:border-primary rounded-xl">
              <div className="h-64 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?w=600&q=80" alt="Youth Triathlon Training" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-navy mb-4">Youth Triathlon Training</h3>
                <p className="text-slate-600 mb-8 flex-grow leading-relaxed font-light">Structured swim, bike, and run training helps kids discover new skills, accountability, teamwork, and resilience.</p>
                <Link to="/programs" className="inline-flex items-center text-primary font-bold hover:text-primary-dark transition-colors group-hover:gap-2">
                  Learn More &rarr;
                </Link>
              </div>
            </motion.div>
            
            {/* Program 2 */}
            <motion.div variants={fadeInUp} className="bg-white overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-2 flex flex-col group border-t-[6px] border-transparent hover:border-primary rounded-xl">
              <div className="h-64 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&q=80" alt="In-School Programming" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-navy mb-4">In-School Programming</h3>
                <p className="text-slate-600 mb-8 flex-grow leading-relaxed font-light">Creative and fun in-school and after-school programs that focus on physical and mental well-being.</p>
                <Link to="/programs" className="inline-flex items-center text-primary font-bold hover:text-primary-dark transition-colors group-hover:gap-2">
                  Learn More &rarr;
                </Link>
              </div>
            </motion.div>

            {/* Program 3 */}
            <motion.div variants={fadeInUp} className="bg-white overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-2 flex flex-col group border-t-[6px] border-transparent hover:border-primary rounded-xl">
              <div className="h-64 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600&q=80" alt="Charity Team" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-navy mb-4">Charity Team</h3>
                <p className="text-slate-600 mb-8 flex-grow leading-relaxed font-light">Join Team Live Grit and dedicate your participation in endurance sports to ensure all Chicago's youth have the opportunity to achieve their full potential.</p>
                <Link to="/programs" className="inline-flex items-center text-primary font-bold hover:text-primary-dark transition-colors group-hover:gap-2">
                  Learn More &rarr;
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Impact Quote Banner */}
      <section className="py-24 bg-navy relative flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-24 h-1 bg-primary mx-auto mb-12"></div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-12 italic">
              "Our focus is as much on mental well-being as it is on physical well-being."
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mt-12"></div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <span className="text-primary font-bold tracking-widest uppercase mb-3 block text-sm">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-navy">Voices from our community.</h2>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <motion.div variants={fadeInUp} className="h-full">
              <TestimonialCard 
                quote="Luis was afraid of falling, he was afraid people were going to make fun of him. I told him, 'Everyone starts from somewhere. Everyone falls. It's all about picking yourself up.' He needed somebody else to tell him to get back up. He needed a team."
                author="Zoe M."
                role="Luis's Mom"
              />
            </motion.div>
            <motion.div variants={fadeInUp} className="h-full">
              <TestimonialCard 
                quote="It's a beautiful thing. This is huge for our entire family. Brandon has a younger sister who wants to join now. My husband and I said, 'We should get out and try that ourselves.'"
                author="Krystal S."
                role="Brandon's Mom"
              />
            </motion.div>
            <motion.div variants={fadeInUp} className="h-full">
              <TestimonialCard 
                quote="It's something that's not normally introduced to kids in our community. She loves swimming. She wants to be a professional swimmer."
                author="Shavon L."
                role="Jamilah's Mom"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section 
        className="py-24"
        style={{ background: 'linear-gradient(135deg, #0096C7 0%, #1A1A2E 100%)' }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8">Ready to make a difference?</h2>
            <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto font-light">
              Whether you want to support our young athletes financially or give your time as a volunteer, your contribution matters.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link
                to="/get-involved"
                className="bg-white hover:bg-slate-50 text-primary px-10 py-4 rounded-full font-bold text-lg transition-all hover:-translate-y-1 shadow-[0_4px_24px_rgba(0,0,0,0.08)]"
              >
                Donate Now
              </Link>
              <Link
                to="/get-involved"
                className="bg-transparent hover:bg-white/10 text-white border-2 border-white px-10 py-4 rounded-full font-bold text-lg transition-all hover:-translate-y-1 shadow-[0_4px_24px_rgba(0,0,0,0.08)]"
              >
                Volunteer With Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
