"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import DoctorCard from "./DoctorCard";
import { ArrowRight, Loader2 } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

export default function DoctorsSection() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/api/doctors?limit=6&sort=rating`)
      .then((r) => r.json())
      .then((d) => setDoctors(d.data || []))
      .catch(() => setDoctors([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-24 bg-navy-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
          <div className="space-y-3">
            <div className="text-teal-400 text-sm font-mono tracking-widest uppercase">
              Expert Team
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
              Meet Our{" "}
              <span className="gradient-text">Specialists</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-xl">
              Board-certified physicians with decades of combined experience across every major specialty.
            </p>
          </div>
          <Link
            href="/doctors"
            className="mt-6 md:mt-0 inline-flex items-center gap-2 text-teal-400 hover:text-teal-300 font-medium transition-colors group"
          >
            View All Doctors
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-teal-500 animate-spin" />
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.map((doc) => (
              <DoctorCard key={doc.id} doctor={doc} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
