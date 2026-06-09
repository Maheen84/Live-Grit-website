import { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Programs() {
  const [openFaq, setOpenFaq] = useState(null);

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const faqs = [
    { q: "Does my child need to know how to swim?", a: "No prior swimming experience is required. Our coaches teach swimming from the ground up in a safe, supportive environment." },
    { q: "Do we need to provide a bicycle?", a: "No. Live Grit SOARS provides all necessary equipment including bikes and helmets for program participants." },
    { q: "How long is the training season?", a: "Our main training season runs from spring through August, culminating in the Chicago Triathlon. In-school programs run on the Chicago Public Schools calendar." },
    { q: "How can I volunteer?", a: "We'd love your help! Visit our Get Involved page or email contact@livegritsoars.org to learn about volunteer opportunities." },
    { q: "How do I enroll my child?", a: "Reach out through our Contact page or email contact@livegritsoars.org. We'll connect you with the right program for your child's age and experience level." }
  ];

  const mosaicImages = [
    "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&q=80",
    "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=400&q=80",
    "https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?w=400&q=80",
    "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&q=80",
    "https://images.unsplash.com/photo-1565728744382-61accd4aa148?w=400&q=80",
    "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=400&q=80"
  ];

  return (
    <div className="bg-white font-['Outfit'] scroll-smooth pt-16">
      <Helmet>
        <title>Programs | Live Grit SOARS</title>
        <meta name="description" content="Explore Live Grit SOARS programs including Youth Triathlon Training, In-School Programming, and the Charity Team." />
      </Helmet>

      {/* SECTION 1 — PAGE HERO */}
      <section className="bg-[#1A1A2E] py-20 px-4 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.h1 
            initial="hidden" animate="visible" variants={fadeInUp}
            className="text-5xl md:text-[4rem] font-extrabold text-white leading-tight mb-6"
          >
            Programs Built to <br className="hidden md:block"/>
            <span className="relative inline-block">
              Transform Young Lives.
              <motion.div 
                initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute -bottom-2 left-0 right-0 h-2 bg-[#00B4D8] origin-left rounded-full"
              />
            </span>
          </motion.h1>
          
          <motion.p 
            initial="hidden" animate="visible" variants={{...fadeInUp, visible: {...fadeInUp.visible, transition: {delay: 0.2}}}}
            className="text-xl text-slate-300 font-light max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            From the pool to the finish line — every Live Grit SOARS program is designed to build strength, confidence, and community in Chicago's youth.
          </motion.p>
          
          <motion.div 
            initial="hidden" animate="visible" variants={staggerContainer}
            className="flex flex-wrap justify-center gap-4"
          >
            {["Since 2015", "3 Core Programs", "Chicago Public Schools Partner"].map((stat, i) => (
              <motion.span key={i} variants={fadeInUp} className="bg-[#00B4D8] text-white px-6 py-2 rounded-full font-semibold text-sm tracking-wide shadow-lg">
                {stat}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 — CHICAGO TRIATHLON PROGRAM */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center mb-20">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
              className="w-full lg:w-[55%]"
            >
              <span className="text-[#00B4D8] font-bold tracking-widest uppercase mb-4 block text-sm">PROGRAM 01</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#1A1A2E] mb-6">Chicago Triathlon</h2>
              <div className="text-lg text-slate-600 font-light leading-relaxed mb-6 space-y-6">
                <p>
                  Since 2015, Live Grit SOARS has been training Chicago youth to compete in the Chicago Triathlon. From teaching the athletes to ride a bike to coaching them through the swim, our program uses the sport of triathlon to open doors to empowering experiences and positive role models. Our focus on both physical and mental well-being helps our athletes engage in positive decision-making both on and off the triathlon course.
                </p>
                <p>
                  Live Grit SOARS provides our triathlon program in partnership with community organizations. Know a community organization that would like to offer the Live Grit SOARS program to its youth? Contact us.
                </p>
              </div>
              <Link to="/contact" className="inline-flex items-center text-[#00B4D8] font-bold text-lg hover:text-[#0096C7] transition-colors group">
                Get In Touch <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}
              className="w-full lg:w-[45%]"
            >
              <img 
                src="https://images.unsplash.com/photo-1502904550040-7534597429ae?w=700&q=80" 
                alt="Chicago Triathlon" 
                className="w-full h-[500px] object-cover rounded-[16px] shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
              />
            </motion.div>
          </div>

          {/* Photo Mosaic */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.8 }}
            className="relative rounded-2xl overflow-hidden shadow-xl"
          >
            <div className="grid grid-cols-2 md:grid-cols-3 grid-rows-3 md:grid-rows-2 h-[600px] md:h-[400px]">
              {mosaicImages.map((src, i) => (
                <img key={i} src={src} alt="Race Day Moment" className="w-full h-full object-cover m-0 p-0 block" />
              ))}
            </div>
            <div className="absolute inset-0 bg-[#00B4D8]/80 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-500">
              <h3 className="text-white text-3xl md:text-5xl font-extrabold tracking-tight drop-shadow-md">Race Day Moments</h3>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 — SCHOOL PROGRAMS */}
      <section className="py-20 bg-[#F8F9FA] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
              className="w-full lg:w-[55%]"
            >
              <span className="text-[#00B4D8] font-bold tracking-widest uppercase mb-4 block text-sm">PROGRAM 02</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#1A1A2E] mb-6">School Programs</h2>
              <div className="text-lg text-slate-600 font-light leading-relaxed mb-6 space-y-6">
                <p>
                  Live Grit SOARS partners with Chicago Public Schools to provide in-school and after-school programs. All of our programs focus on the mental and physical well-being of the student athletes. Whether the athletes are learning to ride bikes or participating in a dry-tri (bike, run and obstacles course), we focus on creating a sense of community, providing opportunities to learn social/emotional skills, increase self-esteem, and fostering positive habits for physical well-being.
                </p>
                <p>
                  Know a school that would like to partner with Live Grit SOARS? Contact us.
                </p>
              </div>
              <Link to="/contact" className="inline-flex items-center text-[#00B4D8] font-bold text-lg hover:text-[#0096C7] transition-colors group mb-8">
                Partner With Us <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-4">
                <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-lg shadow-sm border border-slate-100">
                  <span className="text-2xl">🏫</span>
                  <span className="text-sm font-semibold text-[#1A1A2E]">Chicago Public Schools Partner</span>
                </div>
                <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-lg shadow-sm border border-slate-100">
                  <span className="text-2xl">🚲</span>
                  <span className="text-sm font-semibold text-[#1A1A2E]">Bike, Run & Obstacle Courses</span>
                </div>
                <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-lg shadow-sm border border-slate-100">
                  <span className="text-2xl">💪</span>
                  <span className="text-sm font-semibold text-[#1A1A2E]">Social-Emotional Learning Focus</span>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}
              className="w-full lg:w-[45%]"
            >
              <img 
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=700&q=80" 
                alt="School Programs" 
                className="w-full h-[550px] object-cover rounded-[16px] shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — CHARITY TEAM */}
      <section className="py-20 bg-[#1A1A2E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp} className="mb-16 max-w-3xl mx-auto">
            <span className="text-[#00B4D8] font-bold tracking-widest uppercase mb-4 block text-sm">PROGRAM 03</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Join the Charity Team</h2>
            <p className="text-xl text-slate-300 font-light leading-relaxed">
              Join Team Live Grit and dedicate your participation in endurance sports to ensure all Chicago's youth have the opportunity to achieve their full potential.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          >
            <motion.div variants={fadeInUp} className="bg-white rounded-[16px] p-8 shadow-xl border-t-[4px] border-t-[#00B4D8] text-left hover:scale-[1.03] transition-transform duration-300">
              <div className="text-5xl mb-6">🏃</div>
              <h3 className="text-2xl font-bold text-[#1A1A2E] mb-4">Train With Us</h3>
              <p className="text-slate-600 font-light leading-relaxed">Structured adult training events and group runs/rides to build community while you train for your own race.</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-white rounded-[16px] p-8 shadow-xl border-t-[4px] border-t-[#00B4D8] text-left hover:scale-[1.03] transition-transform duration-300">
              <div className="text-5xl mb-6">🏅</div>
              <h3 className="text-2xl font-bold text-[#1A1A2E] mb-4">Race With Us</h3>
              <p className="text-slate-600 font-light leading-relaxed">Get free entry into the Chicago Triathlon when you join the team and hit your fundraising goals.</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="bg-white rounded-[16px] p-8 shadow-xl border-t-[4px] border-t-[#00B4D8] text-left hover:scale-[1.03] transition-transform duration-300">
              <div className="text-5xl mb-6">❤️</div>
              <h3 className="text-2xl font-bold text-[#1A1A2E] mb-4">Give Back With Us</h3>
              <p className="text-slate-600 font-light leading-relaxed">Your fundraising directly supports youth athletes — providing gear, coaching, and race entries.</p>
            </motion.div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <Link to="/get-involved" className="inline-flex items-center justify-center bg-[#00B4D8] hover:bg-[#0096C7] text-white px-10 py-5 rounded-full font-bold text-lg transition-all shadow-[0_0_20px_rgba(0,180,216,0.4)] hover:shadow-[0_0_30px_rgba(0,180,216,0.6)] group">
              Join The Charity Team <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SECTION 5 — IMPACT QUOTE BANNER */}
      <section className="py-20 relative text-center px-4" style={{ background: 'linear-gradient(135deg, #00B4D8 0%, #0096C7 100%)' }}>
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}>
            <div className="w-24 h-1 bg-white/40 mx-auto mb-10 rounded-full"></div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-10 italic drop-shadow-md">
              "Every swim, every bike ride, every run — we're building futures, one finish line at a time."
            </h2>
            <div className="w-24 h-1 bg-white/40 mx-auto mb-12 rounded-full"></div>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link to="/get-involved" className="bg-white text-[#00B4D8] px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-50 transition-colors shadow-lg">
                Donate Now
              </Link>
              <Link to="/get-involved" className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors">
                Explore Get Involved
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 6 — FAQ */}
      <section className="py-20 bg-[#F8F9FA]">
        <div className="max-w-[760px] mx-auto px-4 sm:px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp} className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-[#1A1A2E]">Frequently Asked Questions</h2>
          </motion.div>
          
          <div className="space-y-4">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <motion.div 
                  initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeInUp}
                  key={i} 
                  className={`bg-white rounded-xl shadow-sm border transition-all duration-300 overflow-hidden ${isOpen ? 'border-l-[3px] border-l-[#00B4D8] border-y-slate-200 border-r-slate-200' : 'border-slate-200'}`}
                >
                  <button 
                    className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none bg-white hover:bg-slate-50 transition-colors"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                  >
                    <span className="font-bold text-[#1A1A2E] text-lg pr-8">{faq.q}</span>
                    <motion.div 
                      animate={{ rotate: isOpen ? 180 : 0 }} 
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0"
                    >
                      <ChevronDown className={`w-6 h-6 ${isOpen ? 'text-[#00B4D8]' : 'text-slate-400'}`} />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }} 
                        animate={{ height: "auto", opacity: 1 }} 
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-slate-600 font-light text-lg leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
