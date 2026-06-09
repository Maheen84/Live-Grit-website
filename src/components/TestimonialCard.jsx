export default function TestimonialCard({ quote, author, role }) {
  return (
    <div className="bg-offwhite p-8 rounded-xl border-l-[4px] border-l-primary relative h-full flex flex-col transition-transform hover:-translate-y-1 shadow-[0_4px_24px_rgba(0,0,0,0.08)] duration-300 pt-12 mt-4">
      <span className="text-primary font-serif text-[5rem] leading-none absolute -top-8 left-6">"</span>
      <p className="text-navy italic mb-8 relative z-10 flex-grow text-lg leading-relaxed mt-2">
        {quote}
      </p>
      <div className="mt-auto">
        <p className="font-bold text-navy">{author}</p>
        {role && <p className="text-sm text-primary font-bold mt-1">{role}</p>}
      </div>
    </div>
  );
}
