import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ramesh Gupta",
    location: "Prayagraj",
    text: "The cardiac team at MediCare Plus saved my life. The doctors were thorough, compassionate, and kept my family informed throughout. Exceptional care.",
    rating: 5,
    dept: "Cardiology",
    avatar: "https://randomuser.me/api/portraits/men/62.jpg",
  },
  {
    name: "Sunita Devi",
    location: "Lucknow",
    text: "After years of knee pain, Dr. Priya's minimally invasive surgery gave me my life back. The entire team was professional and caring from day one.",
    rating: 5,
    dept: "Orthopedics",
    avatar: "https://randomuser.me/api/portraits/women/74.jpg",
  },
  {
    name: "Akash Sharma",
    location: "Varanasi",
    text: "My son's treatment in the pediatrics ward was world-class. Dr. Kavitha and her team were wonderful with both the child and the worried parents.",
    rating: 5,
    dept: "Pediatrics",
    avatar: "https://randomuser.me/api/portraits/men/19.jpg",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-navy-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="text-teal-400 text-sm font-mono tracking-widest uppercase mb-3">Patient Stories</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
            What Our <span className="gradient-text">Patients Say</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map(({ name, location, text, rating, dept, avatar }) => (
            <div key={name} className="glass glass-hover border border-white/10 rounded-3xl p-7 space-y-5">
              <div className="flex items-start justify-between">
                <div className="flex gap-0.5">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold-500 fill-current" />
                  ))}
                </div>
                <Quote className="w-6 h-6 text-teal-500/40" />
              </div>
              <p className="text-slate-300 text-sm leading-relaxed italic">&ldquo;{text}&rdquo;</p>
              <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                <img src={avatar} alt={name} className="w-10 h-10 rounded-full object-cover ring-2 ring-teal-500/20" />
                <div>
                  <div className="font-semibold text-white text-sm">{name}</div>
                  <div className="text-slate-500 text-xs">{location} · {dept}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
