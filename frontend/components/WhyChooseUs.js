import { Shield, Clock, Award, Users, Microscope, Heart } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "NABH Accredited",
    desc: "Nationally accredited for highest standards of patient care and hospital management.",
    color: "text-teal-400",
    bg: "bg-teal-500/10",
  },
  {
    icon: Clock,
    title: "24/7 Emergency",
    desc: "Round-the-clock emergency services with rapid response teams and advanced life support.",
    color: "text-red-400",
    bg: "bg-red-500/10",
  },
  {
    icon: Award,
    title: "25+ Years Excellence",
    desc: "A legacy of excellence in healthcare serving millions of patients across the region.",
    color: "text-gold-500",
    bg: "bg-yellow-500/10",
  },
  {
    icon: Microscope,
    title: "Advanced Technology",
    desc: "State-of-the-art diagnostic equipment, robotic surgery, and AI-assisted diagnostics.",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
  },
  {
    icon: Users,
    title: "Multidisciplinary Care",
    desc: "Expert tumor boards and joint clinics bringing specialists together for your care.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    icon: Heart,
    title: "Patient-First Approach",
    desc: "Compassionate care with transparent communication and personalized treatment plans.",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <div className="text-teal-400 text-sm font-mono tracking-widest uppercase">Why MediCare Plus</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
            Healthcare You Can <span className="gradient-text">Trust</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            We combine clinical excellence with compassionate care, advanced technology, and a genuine commitment to your wellbeing.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc, color, bg }) => (
            <div key={title} className="glass glass-hover border border-white/10 rounded-3xl p-7">
              <div className={`w-12 h-12 ${bg} rounded-2xl flex items-center justify-center mb-5`}>
                <Icon className={`w-6 h-6 ${color}`} />
              </div>
              <h3 className="font-display font-semibold text-lg text-white mb-2">{title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
