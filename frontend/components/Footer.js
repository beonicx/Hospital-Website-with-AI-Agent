import Link from "next/link";
import { Heart, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" fill="white" />
              </div>
              <div>
                <div className="font-display font-bold text-white">MediCare Plus</div>
                <div className="text-[10px] text-teal-400 font-mono tracking-widest">HOSPITAL</div>
              </div>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Providing world-class healthcare with compassion and cutting-edge technology for 25+ years.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 glass border border-white/10 rounded-xl flex items-center justify-center text-slate-400 hover:text-teal-400 hover:border-teal-500/30 transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-5">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {["Home", "Departments", "Doctors", "Appointments", "About Us", "Contact"].map((link) => (
                <li key={link}>
                  <Link href={`/${link.toLowerCase().replace(" ", "-")}`} className="text-slate-500 hover:text-teal-400 transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h4 className="font-semibold text-white mb-5">Departments</h4>
            <ul className="space-y-3 text-sm">
              {["Cardiology", "Neurology", "Orthopedics", "Oncology", "Pediatrics", "Psychiatry"].map((dept) => (
                <li key={dept}>
                  <Link href="/departments" className="text-slate-500 hover:text-teal-400 transition-colors">
                    {dept}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-5">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 text-slate-500">
                <MapPin className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                Civil Lines, Prayagraj, Uttar Pradesh - 211001
              </li>
              <li>
                <a href="tel:1800MEDICARE" className="flex items-center gap-3 text-slate-500 hover:text-teal-400 transition-colors">
                  <Phone className="w-4 h-4 text-teal-400 flex-shrink-0" />
                  1800-MEDICARE (Emergency)
                </a>
              </li>
              <li>
                <a href="mailto:care@medicareplus.in" className="flex items-center gap-3 text-slate-500 hover:text-teal-400 transition-colors">
                  <Mail className="w-4 h-4 text-teal-400 flex-shrink-0" />
                  care@medicareplus.in
                </a>
              </li>
            </ul>
            <div className="mt-5 p-3 glass border border-red-500/20 rounded-xl">
              <div className="flex items-center gap-2 text-red-400 text-xs font-medium mb-1">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                Emergency 24/7
              </div>
              <div className="font-mono text-teal-400 text-sm font-bold">1800-MEDICARE</div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-600">
          <span>© 2024 MediCare Plus Hospital. All rights reserved.</span>
          <span>NABH Accredited · ISO 9001:2015 Certified</span>
        </div>
      </div>
    </footer>
  );
}
