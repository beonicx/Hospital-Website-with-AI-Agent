import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export default function AppointmentCTA() {
  return (
    <section className="py-16 bg-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-teal-600 to-teal-500 p-12 text-center">
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "30px 30px" }}
          />
          <div className="relative space-y-6">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
              Ready to Take Control of Your Health?
            </h2>
            <p className="text-teal-100/80 text-lg max-w-xl mx-auto">
              Book an appointment with our specialists today and take the first step toward better health.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/appointments"
                className="inline-flex items-center gap-2 px-8 py-4 bg-navy-950 text-teal-400 font-bold rounded-2xl hover:bg-navy-900 transition-all hover:shadow-xl group"
              >
                Book Appointment <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="tel:1800MEDICARE"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/20 text-white font-bold rounded-2xl hover:bg-white/30 transition-all border border-white/20"
              >
                <Phone className="w-5 h-5" /> 1800-MEDICARE
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
