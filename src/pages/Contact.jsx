import { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';

// Inline SVG replacements for brand icons not available in all lucide-react versions
const FacebookIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  const [newsletter, setNewsletter] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [newsletterDone, setNewsletterDone] = useState(false);

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };

  const inputClass =
    'w-full px-4 py-[14px] text-[15px] rounded-[10px] bg-white outline-none transition-all duration-200 ' +
    'border-[1.5px] border-[#E2E8F0] focus:border-[#00B4D8] focus:shadow-[0_0_0_3px_rgba(0,180,216,0.15)]';

  const contactBlocks = [
    {
      icon: <Mail className="w-5 h-5 text-[#00B4D8]" />,
      label: 'Email Us',
      value: (
        <a href="mailto:contact@livegritsoars.org" className="text-[#00B4D8] hover:underline break-all">
          contact@livegritsoars.org
        </a>
      ),
    },
    {
      icon: <Phone className="w-5 h-5 text-[#00B4D8]" />,
      label: 'Call Us',
      value: <a href="tel:+13124484584" className="text-slate-600">(312) 448-4584</a>,
    },
    {
      icon: <MapPin className="w-5 h-5 text-[#00B4D8]" />,
      label: 'Visit Us',
      value: (
        <span className="text-slate-600">
          1010 W Monroe
          <br />
          Chicago, IL 60607
        </span>
      ),
    },
  ];

  const socials = [
    { icon: <FacebookIcon className="w-6 h-6" />, href: 'https://facebook.com', label: 'Facebook' },
    { icon: <InstagramIcon className="w-6 h-6" />, href: 'https://instagram.com', label: 'Instagram' },
    { icon: <LinkedinIcon className="w-6 h-6" />, href: 'https://linkedin.com', label: 'LinkedIn' },
  ];

  return (
    <div className="bg-white font-['Outfit'] scroll-smooth pt-16">
      <Helmet>
        <title>Contact Us | Live Grit SOARS</title>
        <meta
          name="description"
          content="Get in touch with Live Grit SOARS — donations, volunteering, enrolling your child, or just learning more. We're here to help."
        />
      </Helmet>

      {/* ── SECTION 1: HERO ── */}
      <section className="bg-[#1A1A2E] py-24 px-4 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-[#00B4D8]/15 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-[#7BC043]/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-5xl md:text-[4rem] font-extrabold text-white leading-tight mb-5"
          >
            We'd Love to{' '}
            <span className="text-[#00B4D8]">Hear From You.</span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={{ ...fadeInUp, visible: { ...fadeInUp.visible, transition: { delay: 0.2, duration: 0.6 } } }}
            className="text-xl text-slate-300 font-light max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Whether you want to donate, volunteer, enroll your child, or just learn more — we're
            here and happy to help.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-wrap justify-center gap-4"
          >
            {['Chicago, IL', 'Reply Within 24hrs', 'contact@livegritsoars.org'].map((pill, i) => (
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

      {/* ── SECTION 2: SPLIT CONTACT LAYOUT ── */}
      <section className="py-20 bg-[#F8F9FA] px-4">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 items-start">

            {/* LEFT — FORM */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeInUp}
              className="w-full lg:w-[55%] bg-white rounded-[20px] p-10 md:p-12 shadow-[0_8px_40px_rgba(0,0,0,0.10)] border-t-[4px] border-t-[#00B4D8]"
            >
              <h2 className="text-3xl font-extrabold text-[#1A1A2E] mb-2">Send Us a Message</h2>
              <p className="text-slate-500 font-light mb-8">
                Fill out the form and we'll get back to you as soon as possible.
              </p>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#00B4D8]/10 flex items-center justify-center text-3xl">✅</div>
                  <h3 className="text-2xl font-bold text-[#1A1A2E]">Message Sent!</h3>
                  <p className="text-slate-500 font-light">We'll be in touch within 24 hours.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-[#00B4D8] font-semibold hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  className="space-y-5"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  {/* Row 1: First + Last */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-bold text-[#1A1A2E] mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        required
                        placeholder="Jane"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-bold text-[#1A1A2E] mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        required
                        placeholder="Doe"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Row 2: Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-[#1A1A2E] mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                  </div>

                  {/* Row 3: Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-[#1A1A2E] mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      placeholder="(312) 000-0000"
                      className={inputClass}
                    />
                  </div>

                  {/* Row 4: Dropdown */}
                  <div>
                    <label htmlFor="interest" className="block text-sm font-bold text-[#1A1A2E] mb-2">
                      I'm interested in:
                    </label>
                    <select
                      id="interest"
                      required
                      defaultValue=""
                      className={`${inputClass} appearance-none cursor-pointer`}
                    >
                      <option value="" disabled>Select an option...</option>
                      <option value="Donating">Donating</option>
                      <option value="Volunteering">Volunteering</option>
                      <option value="Enrolling My Child">Enrolling My Child</option>
                      <option value="Partnering with a School">Partnering with a School</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  {/* Row 5: Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-bold text-[#1A1A2E] mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      placeholder="How can we help you?"
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#00B4D8] hover:bg-[#0096C7] hover:scale-[1.01] text-white font-semibold py-4 text-[16px] rounded-full transition-all shadow-md mt-2"
                  >
                    Send Message →
                  </button>
                </form>
              )}
            </motion.div>

            {/* RIGHT — CONTACT INFO + MAP */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeInUp}
              className="w-full lg:w-[45%] flex flex-col gap-6"
            >
              <div>
                <h2 className="text-3xl font-extrabold text-[#1A1A2E] mb-2">Get In Touch</h2>
                <p className="text-slate-500 font-light">
                  Reach out directly or visit us at our Chicago location.
                </p>
              </div>

              {/* Contact Blocks */}
              <div className="flex flex-col gap-4">
                {contactBlocks.map(({ icon, label, value }, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-[12px] px-6 py-5 shadow-[0_2px_12px_rgba(0,0,0,0.07)] border-l-[3px] border-l-[#00B4D8] flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#00B4D8]/10 flex items-center justify-center shrink-0 mt-0.5">
                      {icon}
                    </div>
                    <div>
                      <p className="font-bold text-[#1A1A2E] mb-0.5">{label}</p>
                      <div className="text-sm">{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Google Maps */}
              <div className="rounded-[16px] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.12)] flex-shrink-0">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2970.4795325850935!2d-87.6548777!3d41.881476!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e2cc27bfa7c53%3A0xcda7709a8ccf3c8f!2s1010%20W%20Monroe%20St%2C%20Chicago%2C%20IL%2060607!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                  width="100%"
                  height="280"
                  style={{ border: 'none', display: 'block' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Live Grit SOARS Location"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: NEWSLETTER ── */}
      <section className="py-16 px-4" style={{ background: 'linear-gradient(135deg, #00B4D8 0%, #0096C7 100%)' }}>
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeInUp}
            className="flex flex-col md:flex-row items-center justify-between gap-10"
          >
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-2">Stay Up to Date</h2>
              <p className="text-white/80 font-light text-lg max-w-md">
                Be the first to know about events, programs, and Live Grit SOARS news. Subscribe to
                our email list.
              </p>
            </div>

            {newsletterDone ? (
              <div className="flex items-center gap-3 bg-white/20 rounded-full px-8 py-4 text-white font-semibold text-lg">
                ✅ You're subscribed!
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setNewsletterDone(true);
                }}
                className="flex flex-col sm:flex-row w-full md:w-auto"
              >
                <input
                  type="email"
                  required
                  value={newsletter}
                  onChange={(e) => setNewsletter(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full sm:w-[320px] px-6 py-4 rounded-t-full sm:rounded-l-full sm:rounded-r-none outline-none text-[#1A1A2E] font-medium text-[15px] border-none"
                />
                <button
                  type="submit"
                  className="bg-[#1A1A2E] hover:bg-[#1A1A2E]/85 text-white font-bold px-7 py-4 rounded-b-full sm:rounded-r-full sm:rounded-l-none transition-colors whitespace-nowrap"
                >
                  Join →
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 4: SOCIAL + QUICK LINKS ── */}
      <section className="py-14 bg-white px-4 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeInUp}
        >
          <h2 className="text-3xl font-extrabold text-[#1A1A2E] mb-2">Follow Our Journey</h2>
          <p className="text-slate-500 font-light mb-8">See our athletes in action on social media.</p>

          <div className="flex justify-center gap-5 mb-10">
            {socials.map(({ icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="group w-16 h-16 rounded-full bg-white shadow-[0_4px_16px_rgba(0,0,0,0.10)] flex items-center justify-center text-[#00B4D8] hover:bg-[#00B4D8] hover:text-white transition-all duration-300 border border-slate-100"
              >
                {icon}
              </a>
            ))}
          </div>

          <div className="w-20 h-px bg-slate-200 mx-auto mb-6" />

          <p className="text-slate-400 text-sm">
            © 2026 Live Grit SOARS · contact@livegritsoars.org · (312) 448-4584
          </p>
        </motion.div>
      </section>
    </div>
  );
}
