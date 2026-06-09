export default function ContactForm() {
  return (
    <form className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="font-semibold text-slate-700">Name</label>
        <input 
          id="name" 
          type="text" 
          required 
          className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          placeholder="Your full name"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="font-semibold text-slate-700">Email</label>
        <input 
          id="email" 
          type="email" 
          required 
          className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          placeholder="Your email address"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="topic" className="font-semibold text-slate-700">Topic</label>
        <select 
          id="topic" 
          required
          className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-slate-700"
        >
          <option value="">Select a topic</option>
          <option value="program">Program inquiry</option>
          <option value="volunteer">Volunteer opportunity</option>
          <option value="partnership">Partnership</option>
          <option value="donation">Donation support</option>
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="font-semibold text-slate-700">Message</label>
        <textarea 
          id="message" 
          rows="5" 
          required
          className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
          placeholder="How can we help you?"
        ></textarea>
      </div>

      <button 
        type="button" 
        onClick={() => alert("This is a demo. Forms would be connected to a backend in production.")}
        className="mt-2 bg-primary hover:bg-primary-dark text-white font-bold py-4 px-8 rounded-xl transition-colors shadow-lg shadow-primary/20"
      >
        Send Message
      </button>
    </form>
  );
}
