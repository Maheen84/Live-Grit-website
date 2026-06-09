import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

export default function Services() {
  return (
    <div className="bg-white">
      <Helmet>
        <title>Live Grit Services | Programs for Chicago Youth</title>
        <meta name="description" content="Explore Live Grit services including youth triathlon training, mentorship, race support, volunteer opportunities, and equitable access programs." />
      </Helmet>

      {/* Hero */}
      <section className="bg-slate-50 py-20 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-accent font-bold tracking-wider uppercase mb-2 block">Services & Programs</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
            Practical support for young athletes and the community around them.
          </h1>
          <p className="text-xl text-slate-600">
            Live Grit programs are built to reduce barriers, build confidence, and keep youth connected to positive, challenging experiences.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <div className="p-10 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-2xl">🏊</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Youth Triathlon Program</h2>
              <p className="text-slate-600 mb-8">
                Training for swimming, biking, and running with coaching that supports beginners and developing athletes.
              </p>
              <Link to="/contact" className="inline-block border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white px-6 py-2 rounded-full font-medium transition-colors">
                Ask About Training
              </Link>
            </div>

            <div className="p-10 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-2xl">🏅</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Race Preparation</h2>
              <p className="text-slate-600 mb-8">
                Guidance, team practices, equipment support, and encouragement leading into youth race events.
              </p>
              <Link to="/contact" className="inline-block border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white px-6 py-2 rounded-full font-medium transition-colors">
                Contact the Team
              </Link>
            </div>

            <div className="p-10 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-slate-900/10 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-2xl">🤝</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Volunteer & Mentor Support</h2>
              <p className="text-slate-600 mb-8">
                Opportunities for adults and partners to support practices, events, logistics, mentorship, and community engagement.
              </p>
              <Link to="/contact" className="inline-block border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white px-6 py-2 rounded-full font-medium transition-colors">
                Volunteer Inquiry
              </Link>
            </div>

            <div className="p-10 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-2xl">💻</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Digital Access Initiatives</h2>
              <p className="text-slate-600 mb-8">
                Device and resource support that helps students stay connected to school, opportunity, and long-term learning.
              </p>
              <Link to="/contact" className="inline-block border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white px-6 py-2 rounded-full font-medium transition-colors">
                Partner With Us
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-accent font-bold tracking-wider uppercase mb-2 block">How Engagement Works</span>
            <h2 className="text-3xl md:text-4xl font-extrabold">Simple, supportive, and team-centered.</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center relative">
              <div className="w-16 h-16 mx-auto bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 relative z-10">1</div>
              <h3 className="text-xl font-bold mb-3">Connect</h3>
              <p className="text-slate-400">Families, volunteers, or partners reach out to learn where support is needed.</p>
            </div>
            <div className="text-center relative">
              <div className="w-16 h-16 mx-auto bg-accent text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 relative z-10">2</div>
              <h3 className="text-xl font-bold mb-3">Prepare</h3>
              <p className="text-slate-400">Participants receive guidance, equipment support, and a clear path into programming.</p>
            </div>
            <div className="text-center relative">
              <div className="w-16 h-16 mx-auto bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 relative z-10">3</div>
              <h3 className="text-xl font-bold mb-3">Train</h3>
              <p className="text-slate-400">Kids practice with coaches and peers in a setting built around effort and encouragement.</p>
            </div>
            <div className="text-center relative">
              <div className="w-16 h-16 mx-auto bg-accent text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 relative z-10">4</div>
              <h3 className="text-xl font-bold mb-3">Celebrate</h3>
              <p className="text-slate-400">Every milestone matters, from first swim strokes to race day finish lines.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
