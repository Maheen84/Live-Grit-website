import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Heart, Users, Check, ArrowRight, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function GetInvolved() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const donateImpacts = [
    'Covers race entry fees',
    'Provides bikes and helmets',
    'Funds coaching and mentorship',
    'Supports in-school programs',
  ];

  const volunteerRoles = [
    'Race day support',
    'Practice assistant',
    'Mentor and coach',
    'Bike Club leader',
  ];

  return (
    <div className="bg-white font-['Outfit'] scroll-smooth pt-16">
      <Helmet>
        <title>Get Involved | Live Grit SOARS</title>
        <meta
          name="description"
          content="Support Live Grit SOARS by donating or volunteering your time to help Chicago's youth thrive through triathlon."
        />
      </Helmet>

      {/* ── SECTION 1: HERO ── */}
      <section className="bg-[#1A1A2E] py-24 px-4 text-center relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-[#00B4D8]/15 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-[#7BC043]/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-5xl md:text-[4rem] font-extrabold text-white leading-tight mb-6"
          >
            Make a Difference in a{' '}
            <span className="text-[#00B4D8]">Chicago Kid's Life.</span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={{ ...fadeInUp, visible: { ...fadeInUp.visible, transition: { delay: 0.2, duration: 0.6 } } }}
            className="text-xl text-slate-300 font-light max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            Whether you give your dollars or your time, your support keeps young athletes swimming,
            cycling, and running toward their futures.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ ...staggerContainer, visible: { ...staggerContainer.visible, transition: { staggerChildren: 0.1, delayChildren: 0.35 } } }}
            className="flex flex-col sm:flex-row justify-center gap-4 mb-10"
          >
            <motion.a
              variants={fadeInUp}
              href="https://www.paypal.com/donate"
              target="_blank"
              rel="noreferrer"
              className="bg-[#00B4D8] hover:brightness-110 hover:scale-[1.02] text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-[0_0_20px_rgba(0,180,216,0.35)] inline-flex items-center justify-center gap-2"
            >
              Donate Now <ArrowRight className="w-5 h-5" />
            </motion.a>
            <motion.a
              variants={fadeInUp}
              href="#volunteer"
              className="border-2 border-white text-white hover:bg-white/10 hover:scale-[1.02] px-10 py-4 rounded-full font-bold text-lg transition-all inline-flex items-center justify-center"
            >
              Volunteer
            </motion.a>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-wrap justify-center gap-4"
          >
            {['100+ Volunteers', 'Since 2015', 'Every Dollar Counts'].map((pill, i) => (
              <motion.span
                key={i}
                variants={fadeInUp}
                className="bg-[#00B4D8] text-white px-6 py-2 rounded-full font-semibold text-sm tracking-wide shadow-md"
              >
                {pill}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 2: TWO WAYS TO HELP ── */}
      <section className="py-20 bg-white px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
            className="text-center mb-14"
          >
            <span className="text-[#00B4D8] font-bold tracking-widest uppercase mb-3 block text-sm">
              Get Involved
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#1A1A2E]">
              Two Ways to Support Our Mission
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {/* Donate Card */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-[20px] p-12 flex flex-col shadow-[0_8px_32px_rgba(0,0,0,0.10)] border-t-[4px] border-t-[#00B4D8] hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="w-16 h-16 bg-[#00B4D8]/10 rounded-2xl flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-[#00B4D8]" strokeWidth={2.5} />
              </div>
              <h2 className="text-3xl font-extrabold text-[#1A1A2E] mb-5">Donate</h2>
              <p className="text-lg text-slate-600 font-light leading-relaxed mb-8">
                Your contribution will help build stronger kids in Chicago. Every dollar goes directly
                toward equipment, coaching, and race entries for our athletes. No kid is turned away
                due to cost — your generosity makes that possible.
              </p>
              <ul className="space-y-3 mb-10 flex-grow">
                {donateImpacts.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#00B4D8]/15 flex items-center justify-center">
                      <Check className="w-3 h-3 text-[#00B4D8]" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="https://www.paypal.com/donate"
                target="_blank"
                rel="noreferrer"
                className="bg-[#00B4D8] hover:brightness-110 hover:scale-[1.02] text-white px-8 py-4 rounded-full font-bold text-lg text-center transition-all shadow-md block"
              >
                Donate Now
              </a>
            </motion.div>

            {/* Volunteer Card */}
            <motion.div
              id="volunteer"
              variants={fadeInUp}
              className="bg-white rounded-[20px] p-12 flex flex-col shadow-[0_8px_32px_rgba(0,0,0,0.10)] border-t-[4px] border-t-[#7BC043] hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="w-16 h-16 bg-[#7BC043]/10 rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-[#7BC043]" strokeWidth={2.5} />
              </div>
              <h2 className="text-3xl font-extrabold text-[#1A1A2E] mb-5">Volunteer</h2>
              <p className="text-lg text-slate-600 font-light leading-relaxed mb-8">
                Our programs cannot run without the help of our volunteers. From being a coach and
                mentor at an after-school program to helping on event days, there are many
                opportunities to get involved. And you don't need to be an endurance athlete!
              </p>
              <ul className="space-y-3 mb-10 flex-grow">
                {volunteerRoles.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#7BC043]/15 flex items-center justify-center">
                      <Check className="w-3 h-3 text-[#7BC043]" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="bg-[#7BC043] hover:brightness-110 hover:scale-[1.02] text-white px-8 py-4 rounded-full font-bold text-lg text-center transition-all shadow-md block"
              >
                Volunteer With Us
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 3: VOLUNTEER SPOTLIGHT ── */}
      <section className="py-20 bg-[#F8F9FA] px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
            className="text-center mb-14"
          >
            <span className="text-[#00B4D8] font-bold tracking-widest uppercase mb-3 block text-sm">
              Your Time Matters
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#1A1A2E] mb-4">
              Current Volunteer Opportunities
            </h2>
            <p className="text-xl text-slate-600 font-light max-w-2xl mx-auto">
              Your time is valuable — put it to good use! No previous coaching experience needed,
              just a love for kids and community.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {/* Bike Club Card */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-[16px] p-8 shadow-[0_4px_24px_rgba(0,0,0,0.08)] border-l-[4px] border-l-[#7BC043] flex flex-col"
            >
              <span className="self-start bg-[#00B4D8] text-white text-xs font-bold tracking-wide px-4 py-1.5 rounded-full mb-6">
                🚲 Active Opportunity
              </span>
              <h3 className="text-2xl font-extrabold text-[#1A1A2E] mb-6">Bike Club Leader</h3>

              <div className="grid grid-cols-2 gap-x-6 gap-y-4 mb-6 text-sm">
                {[
                  ['Dates', 'Saturdays, April 15 – June 17'],
                  ['Time', '11am – 1pm'],
                  ['Where', 'Parks and trails throughout the city'],
                  ['Ages', 'Athletes 10–18 years old'],
                ].map(([label, value]) => (
                  <div key={label}>
                    <span className="text-[#00B4D8] font-bold block mb-0.5">{label}</span>
                    <span className="text-slate-600 font-light">{value}</span>
                  </div>
                ))}
              </div>

              <p className="text-slate-600 font-light leading-relaxed mb-8 flex-grow">
                Every Saturday a group of athletes will experience the joy of cycling through
                Chicago's parks and trails. You'll support young riders — some experiencing two
                wheels for the first time. Bikes and carpooling provided. No coaching experience
                needed, just a love for bikes!
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#00B4D8] hover:brightness-110 hover:scale-[1.02] text-white px-7 py-3 rounded-full font-bold transition-all shadow-md self-start"
              >
                Sign Up <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Race Day Card */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-[16px] p-8 shadow-[0_4px_24px_rgba(0,0,0,0.08)] border-l-[4px] border-l-[#7BC043] flex flex-col"
            >
              <span className="self-start bg-[#00B4D8] text-white text-xs font-bold tracking-wide px-4 py-1.5 rounded-full mb-6">
                🏅 Seasonal Opportunity
              </span>
              <h3 className="text-2xl font-extrabold text-[#1A1A2E] mb-6">
                Chicago Triathlon Race Day Support
              </h3>

              <div className="grid grid-cols-2 gap-x-6 gap-y-4 mb-6 text-sm">
                {[
                  ['Event', 'Chicago Triathlon'],
                  ['When', 'August (annual)'],
                  ['Where', 'Chicago Lakefront'],
                  ['Commitment', '1 day'],
                ].map(([label, value]) => (
                  <div key={label}>
                    <span className="text-[#00B4D8] font-bold block mb-0.5">{label}</span>
                    <span className="text-slate-600 font-light">{value}</span>
                  </div>
                ))}
              </div>

              <p className="text-slate-600 font-light leading-relaxed mb-8 flex-grow">
                Help make race day magic happen for our young athletes. Roles include transition area
                support, finish line cheering, athlete escort, and equipment management. One of the
                most rewarding days of the year!
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#00B4D8] hover:brightness-110 hover:scale-[1.02] text-white px-7 py-3 rounded-full font-bold transition-all shadow-md self-start"
              >
                Express Interest <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 4: IMPACT QUOTE BANNER ── */}
      <section className="py-20 bg-[#1A1A2E] px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
          >
            <div className="w-24 h-1 bg-[#00B4D8]/50 mx-auto mb-10 rounded-full" />
            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-10 italic">
              "You don't need to be an endurance athlete to change a child's life.{' '}
              <span className="text-[#00B4D8]">You just need to show up.</span>"
            </h2>
            <div className="w-24 h-1 bg-[#00B4D8]/50 mx-auto mb-12 rounded-full" />
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#00B4D8] hover:brightness-110 hover:scale-[1.02] text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-[0_0_20px_rgba(0,180,216,0.35)]"
            >
              Get In Touch <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 5: CONTACT PROMPT ── */}
      <section className="py-20 bg-white px-4">
        <div className="max-w-[640px] mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
          >
            <h2 className="text-4xl font-extrabold text-[#1A1A2E] mb-4">Have Questions?</h2>
            <p className="text-xl text-slate-600 font-light mb-10 leading-relaxed">
              Reach out to us directly and we'll find the right opportunity for you.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-6 mb-12">
              <a
                href="mailto:contact@livegritsoars.org"
                className="flex items-center justify-center gap-3 bg-[#F8F9FA] hover:bg-slate-100 px-6 py-4 rounded-2xl font-medium text-[#1A1A2E] transition-colors border border-slate-200"
              >
                <Mail className="w-5 h-5 text-[#00B4D8]" />
                contact@livegritsoars.org
              </a>
              <a
                href="tel:+13124484584"
                className="flex items-center justify-center gap-3 bg-[#F8F9FA] hover:bg-slate-100 px-6 py-4 rounded-2xl font-medium text-[#1A1A2E] transition-colors border border-slate-200"
              >
                <Phone className="w-5 h-5 text-[#00B4D8]" />
                (312) 448-4584
              </a>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#00B4D8] hover:brightness-110 hover:scale-[1.02] text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-[0_4px_16px_rgba(0,180,216,0.30)]"
            >
              Send Us a Message <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
