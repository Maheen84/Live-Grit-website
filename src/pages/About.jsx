import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Users, Zap, Shield, Heart, User } from 'lucide-react';

export default function About() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="bg-white pt-16">
      <Helmet>
        <title>About Us | Live Grit SOARS</title>
        <meta name="description" content="Learn about Live Grit SOARS and our mission to support Chicago's youth." />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-[#1A1A2E] pt-32 pb-24 border-b-[6px] border-teal-500 relative overflow-hidden">
        {/* Teal gradient accent */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-teal-600/10 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h1 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-5xl md:text-6xl font-extrabold text-white mb-6"
          >
            More Than a <span className="text-teal-400">Triathlon Team.</span>
          </motion.h1>
          <motion.p 
            initial="hidden"
            animate="visible"
            variants={{ ...fadeInUp, visible: { ...fadeInUp.visible, transition: { delay: 0.2, duration: 0.6 } } }}
            className="text-xl text-slate-300 font-light max-w-3xl mx-auto"
          >
            We're a community committed to proving that every Chicago kid deserves access to sport, mentorship, and belief in themselves.
          </motion.p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="border-l-[6px] border-teal-500 pl-8"
            >
              <span className="text-teal-600 font-bold tracking-widest uppercase mb-4 block text-sm">Our Mission</span>
              <h2 className="text-4xl font-extrabold text-[#1A1A2E] mb-6 leading-tight">
                To support Chicago's youth in developing their mental and physical strength through the sport of triathlon.
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed font-light mb-6">
                Whether our athletes are learning to swim, riding a bike or training for a run, our programs aim to open doors to empowering experiences and positive role models. Our focus is as much on mental well-being as it is on physical well-being.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed font-light">
                Founded in Chicago, Live Grit SOARS has spent over a decade removing barriers — providing equipment, coaching, registration support, and a team family that shows up for every kid, every race.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80" 
                alt="Community running" 
                className="w-full h-[450px] object-cover rounded-xl shadow-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story / History Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <span className="text-teal-600 font-bold tracking-widest uppercase mb-4 block text-sm">Our Story</span>
            <h2 className="text-4xl font-extrabold text-[#1A1A2E] mb-8">
              Built from the finish line up.
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed font-light">
              Live Grit SOARS started with a simple belief — that triathlon could transform young lives. What began as a small group of Chicago kids training together has grown into a full nonprofit serving hundreds of youth across the city. Every swim, every bike ride, every run is part of something bigger.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Impact Numbers Strip */}
      <section className="py-20 bg-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={fadeInUp}>
              <div className="text-6xl font-extrabold mb-2">500+</div>
              <div className="text-lg font-medium text-teal-100">Kids impacted</div>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <div className="text-6xl font-extrabold mb-2">12+</div>
              <div className="text-lg font-medium text-teal-100">Years serving Chicago youth</div>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <div className="text-6xl font-extrabold mb-2">3</div>
              <div className="text-lg font-medium text-teal-100">Core programs running today</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <h2 className="text-4xl font-extrabold text-[#1A1A2E] mb-16">Our Core Values</h2>
          </motion.div>
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={fadeInUp} className="flex flex-col items-center">
              <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mb-6 text-white shadow-lg shadow-teal-500/30">
                <Users size={36} />
              </div>
              <h3 className="text-2xl font-bold text-[#1A1A2E] mb-4">Community</h3>
              <p className="text-slate-600 font-light">Coaches, volunteers, and parents working together to create consistent support.</p>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="flex flex-col items-center">
              <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mb-6 text-white shadow-lg shadow-teal-500/30">
                <Zap size={36} />
              </div>
              <h3 className="text-2xl font-bold text-[#1A1A2E] mb-4">Empowerment</h3>
              <p className="text-slate-600 font-light">Kids gain confidence when they experience purpose and belong to a team.</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex flex-col items-center">
              <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mb-6 text-white shadow-lg shadow-teal-500/30">
                <Shield size={36} />
              </div>
              <h3 className="text-2xl font-bold text-[#1A1A2E] mb-4">Strength</h3>
              <p className="text-slate-600 font-light">Building physical endurance and mental resilience that lasts a lifetime.</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex flex-col items-center">
              <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mb-6 text-white shadow-lg shadow-teal-500/30">
                <Heart size={36} />
              </div>
              <h3 className="text-2xl font-bold text-[#1A1A2E] mb-4">Access</h3>
              <p className="text-slate-600 font-light">We believe no child should be left out because of cost. Equipment, fees, and training — we cover the gaps.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <span className="text-teal-600 font-bold tracking-widest uppercase mb-3 block text-sm">Leadership</span>
            <h2 className="text-4xl font-extrabold text-[#1A1A2E] mb-16">Meet Our Team</h2>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {[
              { name: "Gillian Larson", role: "Executive Director" },
              { name: "Team Member", role: "Head Coach" },
              { name: "Team Member", role: "Program Coordinator" },
              { name: "Team Member", role: "Volunteer Lead" },
            ].map((member, i) => (
              <motion.div 
                key={i} 
                variants={fadeInUp}
                className="bg-white rounded-2xl p-8 flex flex-col items-center shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-32 h-32 rounded-full mb-6 flex items-center justify-center bg-gradient-to-br from-teal-400 to-teal-600 text-white shadow-lg shadow-teal-500/20">
                  <User size={48} className="opacity-80" />
                </div>
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-1">{member.name}</h3>
                <p className="text-teal-600 font-medium">{member.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
