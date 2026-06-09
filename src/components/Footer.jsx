import { Link } from 'react-router-dom';
// No lucide-react imports needed for social icons as we use inline SVGs

export default function Footer() {
  return (
    <footer className="bg-navy text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-6">
            <span className="font-bold text-2xl tracking-tight text-white">live grit <span className="text-accent uppercase">SOARS</span></span>
          </Link>
          <p className="mb-2 text-slate-300">1010 W Monroe, Chicago, IL 60607</p>
          <p>
            <a href="mailto:contact@livegritsoars.org" className="hover:text-primary transition-colors text-slate-300">
              contact@livegritsoars.org
            </a>
          </p>
          <p className="mt-1 mb-6">
            <a href="tel:3124484584" className="hover:text-primary transition-colors text-slate-300">
              (312) 448-4584
            </a>
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-white hover:text-primary transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="#" className="text-white hover:text-primary transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="#" className="text-white hover:text-primary transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
          </div>
        </div>
        
        <div className="flex flex-col space-y-4 md:pl-12">
          <h3 className="text-white font-bold text-lg mb-2">Quick Links</h3>
          <Link to="/about" className="hover:text-primary transition-colors w-max text-slate-300">About Us</Link>
          <Link to="/programs" className="hover:text-primary transition-colors w-max text-slate-300">Programs</Link>
          <Link to="/get-involved" className="hover:text-primary transition-colors w-max text-slate-300">Get Involved</Link>
          <Link to="/contact" className="hover:text-primary transition-colors w-max text-slate-300">Contact</Link>
        </div>

        <div>
          <h3 className="text-white font-bold text-lg mb-4">Support Our Mission</h3>
          <p className="mb-6 text-slate-300 leading-relaxed">
            Your contribution will help build stronger kids in Chicago.
          </p>
          <Link to="/get-involved" className="inline-block bg-primary text-white hover:bg-primary-dark px-8 py-3 rounded-full font-bold transition-all hover:-translate-y-1 hover:shadow-lg shadow-md">
            Donate Today
          </Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-slate-800 text-sm text-center text-slate-400">
        <p>&copy; 2026 Live Grit SOARS. All rights reserved.</p>
      </div>
    </footer>
  );
}
