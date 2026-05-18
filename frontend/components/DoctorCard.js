import Link from "next/link";
import Image from "next/image";
import { Star, Clock, DollarSign, BookOpen } from "lucide-react";

export default function DoctorCard({ doctor }) {
  return (
    <div className="glass glass-hover rounded-3xl overflow-hidden border border-white/10 group">
      {/* Header */}
      <div className="relative bg-gradient-to-br from-navy-900 to-slate-900 p-6 pb-4">
        {/* Availability badge */}
        <div
          className={`absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
            doctor.available
              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
              : "bg-slate-500/20 text-slate-400 border border-slate-500/30"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${doctor.available ? "bg-emerald-400 animate-pulse" : "bg-slate-400"}`}
          />
          {doctor.available ? "Available" : "Unavailable"}
        </div>

        {/* Avatar */}
        <div className="flex items-start gap-4">
          <div className="relative flex-shrink-0">
            <div className="w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-teal-500/30">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div>
            <h3 className="font-display font-semibold text-white text-lg leading-tight">
              {doctor.name}
            </h3>
            <p className="text-teal-400 text-sm font-medium mt-0.5">{doctor.specialty}</p>
            <p className="text-slate-500 text-xs mt-0.5">{doctor.department}</p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-gold-500">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="text-sm font-bold text-white">{doctor.rating}</span>
            </div>
            <div className="text-xs text-slate-500 mt-0.5">Rating</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1">
              <Clock className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-sm font-bold text-white">{doctor.experience}y</span>
            </div>
            <div className="text-xs text-slate-500 mt-0.5">Experience</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-bold text-white">₹{doctor.consultationFee}</div>
            <div className="text-xs text-slate-500 mt-0.5">Consult</div>
          </div>
        </div>

        {/* Qualifications */}
        <div className="flex flex-wrap gap-1.5">
          {doctor.qualifications.slice(0, 2).map((q) => (
            <span
              key={q}
              className="text-xs px-2.5 py-1 bg-white/5 text-slate-400 rounded-lg border border-white/5"
            >
              {q}
            </span>
          ))}
          {doctor.qualifications.length > 2 && (
            <span className="text-xs px-2.5 py-1 bg-teal-500/10 text-teal-400 rounded-lg border border-teal-500/20">
              +{doctor.qualifications.length - 2} more
            </span>
          )}
        </div>

        {/* CTA */}
        <Link
          href={`/appointments?doctor=${doctor.id}`}
          className={`w-full block text-center py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
            doctor.available
              ? "bg-teal-500 hover:bg-teal-400 text-navy-950 hover:shadow-lg hover:shadow-teal-500/25"
              : "bg-white/5 text-slate-500 cursor-not-allowed pointer-events-none"
          }`}
        >
          {doctor.available ? "Book Appointment" : "Not Available"}
        </Link>
      </div>
    </div>
  );
}
